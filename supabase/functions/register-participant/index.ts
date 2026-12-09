// Supabase Edge Function: register-participant
// Server-side validation, spam/rate checks, and atomic PostgreSQL registration RPC.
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

    const body = await req.json();

    // Basic honeypot bot check
    if (body.website && String(body.website).trim().length > 0) {
      return new Response(JSON.stringify({ error: 'Invalid submission detected.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (!body.full_name || !body.email || !body.phone || !body.college_name || !Array.isArray(body.event_ids) || body.event_ids.length === 0) {
      return new Response(JSON.stringify({ error: 'Missing required registration fields.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { data, error } = await supabase.rpc('rpc_register_participant', {
      p_full_name: body.full_name,
      p_email: body.email,
      p_phone: body.phone,
      p_college_name: body.college_name,
      p_department: body.department,
      p_degree: body.degree,
      p_year_of_study: body.year_of_study,
      p_event_ids: body.event_ids,
      p_teams: body.teams ?? [],
      p_payment_mode: body.payment_mode ?? 'free',
      p_transaction_ref: body.transaction_reference ?? null,
      p_proof_path: body.proof_storage_path ?? null,
      p_consent_accepted: Boolean(body.consent_accepted),
    });

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Trigger confirmation email asynchronously if Resend is configured
    const resendApiKey = Deno.env.get('RESEND_API_KEY');
    if (resendApiKey && data?.registration_code) {
      fetch(`${supabaseUrl}/functions/v1/send-confirmation-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${serviceRoleKey}`,
        },
        body: JSON.stringify({
          to: body.email,
          participant_name: body.full_name,
          registration_code: data.registration_code,
          verification_token: data.verification_token,
          status: data.status,
        }),
      }).catch(() => {});
    }

    return new Response(JSON.stringify({ data }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected server error.' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
