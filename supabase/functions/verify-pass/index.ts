// Supabase Edge Function: verify-pass
// Public sanitized pass verification & staff-authenticated check-in
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const { token, mark_checkin, event_id, method } = await req.json();
    if (!token) {
      return new Response(JSON.stringify({ valid: false, message: 'Verification token is required.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data, error } = await supabase.rpc('rpc_verify_pass_public', { p_token: String(token).trim() });
    if (error) {
      return new Response(JSON.stringify({ valid: false, message: error.message }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (mark_checkin && data?.valid) {
      const authHeader = req.headers.get('Authorization');
      if (!authHeader) {
        return new Response(JSON.stringify({ error: 'Volunteer or staff authentication required for check-in.' }), {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const userClient = createClient(supabaseUrl, Deno.env.get('SUPABASE_ANON_KEY')!, {
        global: { headers: { Authorization: authHeader } },
      });
      const { data: userData } = await userClient.auth.getUser();
      if (!userData.user) {
        return new Response(JSON.stringify({ error: 'Invalid staff session.' }), {
          status: 401,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { data: reg } = await supabase
        .from('registrations')
        .select('id, status')
        .or(`verification_token.eq.${token},registration_code.eq.${String(token).toUpperCase()}`)
        .single();

      if (!reg || reg.status !== 'confirmed') {
        return new Response(JSON.stringify({ valid: false, message: 'Only confirmed passes can be checked in.' }), {
          status: 409,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const { error: insertErr } = await supabase.from('attendance').insert({
        registration_id: reg.id,
        event_id: event_id ?? null,
        checked_in_by: userData.user.id,
        check_in_method: method === 'manual_id' ? 'manual_id' : 'qr_scan',
      });

      if (insertErr) {
        const isDuplicate = insertErr.code === '23505';
        return new Response(
          JSON.stringify({
            ...data,
            already_checked_in: isDuplicate,
            message: isDuplicate ? 'Participant is already checked in.' : insertErr.message,
          }),
          { status: isDuplicate ? 409 : 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }

      return new Response(JSON.stringify({ ...data, checked_in: true, message: 'Check-in recorded successfully.' }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ valid: false, message: err instanceof Error ? err.message : 'Verification error.' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
