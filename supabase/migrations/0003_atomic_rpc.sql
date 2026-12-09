-- ============================================================================
-- AVIAN 2027 — Atomic Database RPCs (Registration & QR Pass Verification)
-- Prevents race conditions on capacity, duplicates, and check-ins.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.rpc_register_participant(
  p_full_name TEXT,
  p_email TEXT,
  p_phone TEXT,
  p_college_name TEXT,
  p_department TEXT,
  p_degree TEXT,
  p_year_of_study TEXT,
  p_event_ids UUID[],
  p_teams JSONB DEFAULT '[]'::jsonb,
  p_payment_mode public.payment_mode DEFAULT 'free',
  p_transaction_ref TEXT DEFAULT NULL,
  p_proof_path TEXT DEFAULT NULL,
  p_consent_accepted BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_reg_open BOOLEAN;
  v_max_events INTEGER;
  v_deadline TIMESTAMPTZ;
  v_college_id UUID;
  v_participant_id UUID;
  v_registration_id UUID;
  v_reg_code TEXT;
  v_token TEXT;
  v_total_fee INTEGER := 0;
  v_reg_status public.registration_status;
  v_pay_status public.payment_status;
  v_event RECORD;
  v_team_item JSONB;
  v_team_id UUID;
  v_member JSONB;
  v_slots TEXT[] := ARRAY[]::TEXT[];
BEGIN
  IF NOT p_consent_accepted THEN
    RAISE EXCEPTION 'Participation rules and privacy consent are required.';
  END IF;

  IF array_length(p_event_ids, 1) IS NULL OR array_length(p_event_ids, 1) = 0 THEN
    RAISE EXCEPTION 'At least one competition must be selected.';
  END IF;

  -- Check global registration configuration
  SELECT COALESCE((value ->> 'registration_open')::boolean, TRUE),
         COALESCE((value ->> 'max_events_per_participant')::integer, 3),
         NULLIF(value ->> 'registration_deadline', '')::timestamptz
  INTO v_reg_open, v_max_events, v_deadline
  FROM public.site_settings
  WHERE key = 'event_config';

  IF v_reg_open IS FALSE THEN
    RAISE EXCEPTION 'Registration is currently closed.';
  END IF;

  IF v_deadline IS NOT NULL AND NOW() > v_deadline THEN
    RAISE EXCEPTION 'The registration deadline has passed.';
  END IF;

  IF array_length(p_event_ids, 1) > COALESCE(v_max_events, 3) THEN
    RAISE EXCEPTION 'Maximum permitted events per participant exceeded.';
  END IF;

  -- Lock selected events in deterministic order to prevent deadlocks & overselling
  FOR v_event IN
    SELECT *
    FROM public.events
    WHERE id = ANY(p_event_ids)
    ORDER BY id
    FOR UPDATE
  LOOP
    IF v_event.is_archived OR NOT v_event.registration_open THEN
      RAISE EXCEPTION 'Event "%" is not open for registration.', v_event.title;
    END IF;

    IF v_event.registered_count >= v_event.max_capacity THEN
      RAISE EXCEPTION 'Event "%" has reached maximum capacity.', v_event.title;
    END IF;

    IF v_event.schedule_slot IS NOT NULL AND v_event.schedule_slot = ANY(v_slots) THEN
      RAISE EXCEPTION 'Schedule conflict detected for event "%".', v_event.title;
    END IF;

    IF v_event.schedule_slot IS NOT NULL THEN
      v_slots := array_append(v_slots, v_event.schedule_slot);
    END IF;

    v_total_fee := v_total_fee + v_event.fee_inr;
  END LOOP;

  -- Upsert normalized college
  INSERT INTO public.colleges (name)
  VALUES (TRIM(p_college_name))
  ON CONFLICT (normalized_name) DO UPDATE SET name = EXCLUDED.name
  RETURNING id INTO v_college_id;

  -- Upsert participant by normalized email
  INSERT INTO public.participants (
    user_id, college_id, full_name, email, phone, college_name, department, degree, year_of_study
  )
  VALUES (
    auth.uid(), v_college_id, TRIM(p_full_name), TRIM(p_email), TRIM(p_phone),
    TRIM(p_college_name), TRIM(p_department), TRIM(p_degree), TRIM(p_year_of_study)
  )
  ON CONFLICT (normalized_email) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    phone = EXCLUDED.phone,
    college_id = EXCLUDED.college_id,
    college_name = EXCLUDED.college_name,
    department = EXCLUDED.department,
    degree = EXCLUDED.degree,
    year_of_study = EXCLUDED.year_of_study,
    updated_at = NOW()
  RETURNING id INTO v_participant_id;

  -- Determine initial statuses (never auto-confirm unpaid or manual-proof registrations)
  IF p_payment_mode = 'free' OR v_total_fee = 0 THEN
    v_reg_status := 'confirmed';
    v_pay_status := 'not_required';
  ELSIF p_payment_mode = 'manual_verification' THEN
    v_reg_status := 'pending_verification';
    v_pay_status := 'pending_verification';
  ELSE
    v_reg_status := 'pending';
    v_pay_status := 'pending';
  END IF;

  -- Generate sequential registration code AV27-000001
  v_reg_code := 'AV27-' || LPAD(nextval('public.avian27_registration_seq')::TEXT, 6, '0');

  INSERT INTO public.registrations (
    registration_code, participant_id, status, payment_mode, payment_status,
    total_fee_inr, consent_accepted, consent_accepted_at
  )
  VALUES (
    v_reg_code, v_participant_id, v_reg_status, p_payment_mode, v_pay_status,
    v_total_fee, TRUE, NOW()
  )
  RETURNING id, verification_token INTO v_registration_id, v_token;

  -- Insert event registrations and increment counters atomically
  FOR v_event IN
    SELECT * FROM public.events WHERE id = ANY(p_event_ids)
  LOOP
    INSERT INTO public.event_registrations (registration_id, participant_id, event_id, status)
    VALUES (v_registration_id, v_participant_id, v_event.id, v_reg_status);

    UPDATE public.events
    SET registered_count = registered_count + 1
    WHERE id = v_event.id;
  END LOOP;

  -- Insert team details if provided
  FOR v_team_item IN SELECT * FROM jsonb_array_elements(COALESCE(p_teams, '[]'::jsonb))
  LOOP
    INSERT INTO public.teams (
      registration_id, event_id, team_name, leader_name, leader_email, leader_phone, college_name
    )
    VALUES (
      v_registration_id,
      (v_team_item ->> 'event_id')::UUID,
      v_team_item ->> 'team_name',
      COALESCE(v_team_item ->> 'leader_name', p_full_name),
      COALESCE(v_team_item ->> 'leader_email', p_email),
      COALESCE(v_team_item ->> 'leader_phone', p_phone),
      COALESCE(v_team_item ->> 'college_name', p_college_name)
    )
    RETURNING id INTO v_team_id;

    FOR v_member IN SELECT * FROM jsonb_array_elements(COALESCE(v_team_item -> 'members', '[]'::jsonb))
    LOOP
      INSERT INTO public.team_members (
        team_id, member_name, member_email, member_phone, college_name, department, is_leader
      )
      VALUES (
        v_team_id,
        v_member ->> 'member_name',
        v_member ->> 'member_email',
        v_member ->> 'member_phone',
        COALESCE(v_member ->> 'college_name', p_college_name),
        COALESCE(v_member ->> 'department', p_department),
        COALESCE((v_member ->> 'is_leader')::BOOLEAN, FALSE)
      );
    END LOOP;
  END LOOP;

  -- Create payment record when applicable
  IF v_total_fee > 0 AND p_payment_mode <> 'free' THEN
    INSERT INTO public.payments (
      registration_id, mode, status, amount_inr, transaction_reference, proof_storage_path
    )
    VALUES (
      v_registration_id, p_payment_mode, v_pay_status, v_total_fee, p_transaction_ref, p_proof_path
    );
  END IF;

  -- Audit log
  INSERT INTO public.audit_logs (actor_id, actor_role, action, entity_type, entity_id, details)
  VALUES (
    auth.uid(),
    'participant',
    'registration_created',
    'registration',
    v_registration_id::TEXT,
    jsonb_build_object('registration_code', v_reg_code, 'event_count', array_length(p_event_ids, 1), 'total_fee_inr', v_total_fee)
  );

  RETURN jsonb_build_object(
    'registration_id', v_registration_id,
    'registration_code', v_reg_code,
    'verification_token', v_token,
    'status', v_reg_status,
    'payment_status', v_pay_status,
    'total_fee_inr', v_total_fee
  );
END;
$$;

-- Sanitized Pass Verification (safe for public /verify/:token without exposing phone/email)
CREATE OR REPLACE FUNCTION public.rpc_verify_pass_public(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_result JSONB;
BEGIN
  SELECT jsonb_build_object(
    'valid', TRUE,
    'registration_code', r.registration_code,
    'participant_name', p.full_name,
    'college_name', p.college_name,
    'status', r.status,
    'payment_status', r.payment_status,
    'checked_in', EXISTS (SELECT 1 FROM public.attendance a WHERE a.registration_id = r.id),
    'events', COALESCE((
      SELECT jsonb_agg(jsonb_build_object('title', e.title, 'category', e.category))
      FROM public.event_registrations er
      JOIN public.events e ON e.id = er.event_id
      WHERE er.registration_id = r.id
    ), '[]'::jsonb)
  )
  INTO v_result
  FROM public.registrations r
  JOIN public.participants p ON p.id = r.participant_id
  WHERE r.verification_token = p_token OR r.registration_code = UPPER(TRIM(p_token));

  IF v_result IS NULL THEN
    RETURN jsonb_build_object('valid', FALSE, 'message', 'Pass not found or invalid verification token.');
  END IF;

  RETURN v_result;
END;
$$;
