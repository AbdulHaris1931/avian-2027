-- ============================================================================
-- AVIAN 2027 — Row Level Security (RLS) & Role-Based Access Control Policies
-- ============================================================================

-- Helper functions (SECURITY DEFINER to safely inspect user_roles without recursion)
CREATE OR REPLACE FUNCTION public.has_role(target_role public.app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = (SELECT auth.uid())
      AND role = target_role
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin_or_faculty()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = (SELECT auth.uid())
      AND role IN ('super_admin', 'faculty_coordinator')
  );
$$;

CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = (SELECT auth.uid())
      AND role IN ('super_admin', 'faculty_coordinator', 'student_coordinator', 'volunteer')
  );
$$;

-- Enable RLS across ALL 19 tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.colleges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.event_registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coordinators ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schedules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- 1. profiles
CREATE POLICY "profiles_select_own_or_admin" ON public.profiles
  FOR SELECT USING (id = (SELECT auth.uid()) OR public.is_admin_or_faculty());
CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (id = (SELECT auth.uid()));

-- 2. user_roles
CREATE POLICY "user_roles_select_own_or_super" ON public.user_roles
  FOR SELECT USING (user_id = (SELECT auth.uid()) OR public.has_role('super_admin'));
CREATE POLICY "user_roles_manage_super" ON public.user_roles
  FOR ALL USING (public.has_role('super_admin'));

-- 3. colleges
CREATE POLICY "colleges_public_read" ON public.colleges
  FOR SELECT USING (TRUE);
CREATE POLICY "colleges_admin_manage" ON public.colleges
  FOR ALL USING (public.is_admin_or_faculty());

-- 4. participants (NEVER publicly readable!)
CREATE POLICY "participants_select_own_or_staff" ON public.participants
  FOR SELECT USING (
    user_id = (SELECT auth.uid())
    OR normalized_email = LOWER(COALESCE((SELECT auth.jwt() ->> 'email'), ''))
    OR public.is_admin_or_faculty()
    OR public.has_role('student_coordinator')
  );
CREATE POLICY "participants_admin_manage" ON public.participants
  FOR ALL USING (public.is_admin_or_faculty());

-- 5. events (public read for non-archived; admin/coordinator write)
CREATE POLICY "events_public_read" ON public.events
  FOR SELECT USING (is_archived = FALSE OR public.is_staff());
CREATE POLICY "events_admin_manage" ON public.events
  FOR ALL USING (public.is_admin_or_faculty());

-- 6. registrations (own participant or authorized staff only)
CREATE POLICY "registrations_select_own_or_staff" ON public.registrations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.participants p
      WHERE p.id = registrations.participant_id
        AND (
          p.user_id = (SELECT auth.uid())
          OR p.normalized_email = LOWER(COALESCE((SELECT auth.jwt() ->> 'email'), ''))
        )
    )
    OR public.is_admin_or_faculty()
    OR public.has_role('student_coordinator')
  );
CREATE POLICY "registrations_admin_update" ON public.registrations
  FOR UPDATE USING (public.is_admin_or_faculty());

-- 7. event_registrations
CREATE POLICY "event_regs_select_own_or_staff" ON public.event_registrations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.participants p
      WHERE p.id = event_registrations.participant_id
        AND (
          p.user_id = (SELECT auth.uid())
          OR p.normalized_email = LOWER(COALESCE((SELECT auth.jwt() ->> 'email'), ''))
        )
    )
    OR public.is_admin_or_faculty()
    OR public.has_role('student_coordinator')
  );
CREATE POLICY "event_regs_admin_manage" ON public.event_registrations
  FOR ALL USING (public.is_admin_or_faculty());

-- 8. teams & 9. team_members
CREATE POLICY "teams_select_own_or_staff" ON public.teams
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.registrations r
      JOIN public.participants p ON p.id = r.participant_id
      WHERE r.id = teams.registration_id
        AND (
          p.user_id = (SELECT auth.uid())
          OR p.normalized_email = LOWER(COALESCE((SELECT auth.jwt() ->> 'email'), ''))
        )
    )
    OR public.is_admin_or_faculty()
    OR public.has_role('student_coordinator')
  );
CREATE POLICY "teams_admin_manage" ON public.teams
  FOR ALL USING (public.is_admin_or_faculty());

CREATE POLICY "team_members_select_own_or_staff" ON public.team_members
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.teams t
      JOIN public.registrations r ON r.id = t.registration_id
      JOIN public.participants p ON p.id = r.participant_id
      WHERE t.id = team_members.team_id
        AND (
          p.user_id = (SELECT auth.uid())
          OR p.normalized_email = LOWER(COALESCE((SELECT auth.jwt() ->> 'email'), ''))
        )
    )
    OR public.is_admin_or_faculty()
    OR public.has_role('student_coordinator')
  );

-- 10. payments
CREATE POLICY "payments_select_own_or_admin" ON public.payments
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.registrations r
      JOIN public.participants p ON p.id = r.participant_id
      WHERE r.id = payments.registration_id
        AND (
          p.user_id = (SELECT auth.uid())
          OR p.normalized_email = LOWER(COALESCE((SELECT auth.jwt() ->> 'email'), ''))
        )
    )
    OR public.is_admin_or_faculty()
  );
CREATE POLICY "payments_admin_manage" ON public.payments
  FOR ALL USING (public.is_admin_or_faculty());

-- 11. attendance (volunteers + staff can record & inspect)
CREATE POLICY "attendance_staff_select" ON public.attendance
  FOR SELECT USING (public.is_staff());
CREATE POLICY "attendance_staff_insert" ON public.attendance
  FOR INSERT WITH CHECK (public.is_staff());
CREATE POLICY "attendance_admin_delete" ON public.attendance
  FOR DELETE USING (public.has_role('super_admin'));

-- 12. results (public read when published; admin/coordinator write)
CREATE POLICY "results_public_read_published" ON public.results
  FOR SELECT USING (is_published = TRUE OR public.is_staff());
CREATE POLICY "results_admin_manage" ON public.results
  FOR ALL USING (public.is_admin_or_faculty() OR public.has_role('student_coordinator'));

-- 13. certificates (own participant or admin)
CREATE POLICY "certificates_select_own_or_admin" ON public.certificates
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.participants p
      WHERE p.id = certificates.participant_id
        AND (
          p.user_id = (SELECT auth.uid())
          OR p.normalized_email = LOWER(COALESCE((SELECT auth.jwt() ->> 'email'), ''))
        )
    )
    OR public.is_admin_or_faculty()
  );
CREATE POLICY "certificates_admin_manage" ON public.certificates
  FOR ALL USING (public.is_admin_or_faculty());

-- 14. announcements
CREATE POLICY "announcements_public_read" ON public.announcements
  FOR SELECT USING ((is_published = TRUE AND audience IN ('all', 'participants')) OR public.is_staff());
CREATE POLICY "announcements_admin_manage" ON public.announcements
  FOR ALL USING (public.is_admin_or_faculty());

-- 15. coordinators
CREATE POLICY "coordinators_public_read" ON public.coordinators
  FOR SELECT USING (is_active = TRUE OR public.is_staff());
CREATE POLICY "coordinators_admin_manage" ON public.coordinators
  FOR ALL USING (public.is_admin_or_faculty());

-- 16. schedules
CREATE POLICY "schedules_public_read" ON public.schedules
  FOR SELECT USING (TRUE);
CREATE POLICY "schedules_admin_manage" ON public.schedules
  FOR ALL USING (public.is_admin_or_faculty());

-- 17. faqs
CREATE POLICY "faqs_public_read" ON public.faqs
  FOR SELECT USING (is_published = TRUE OR public.is_staff());
CREATE POLICY "faqs_admin_manage" ON public.faqs
  FOR ALL USING (public.is_admin_or_faculty());

-- 18. site_settings
CREATE POLICY "site_settings_public_read" ON public.site_settings
  FOR SELECT USING (TRUE);
CREATE POLICY "site_settings_super_manage" ON public.site_settings
  FOR ALL USING (public.has_role('super_admin') OR public.has_role('faculty_coordinator'));

-- 19. audit_logs (read-only for admins; inserted via server functions)
CREATE POLICY "audit_logs_admin_read" ON public.audit_logs
  FOR SELECT USING (public.is_admin_or_faculty());
