// Supabase Edge Function: send-confirmation-email
// Sends AVIAN 2027 registration confirmation & digital pass link via Resend.
Deno.serve(async (req) => {
  try {
    const apiKey = Deno.env.get('RESEND_API_KEY');
    const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') ?? 'AVIAN 2027 <registrations@avian2027.avasc.edu.in>';
    const siteUrl = Deno.env.get('SITE_URL') ?? 'https://avian2027.avasc.edu.in';

    if (!apiKey) {
      return new Response(JSON.stringify({ skipped: true, reason: 'RESEND_API_KEY not configured.' }), { status: 200 });
    }

    const { to, participant_name, registration_code, verification_token, status } = await req.json();
    const verifyUrl = `${siteUrl}/verify/${verification_token}`;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [to],
        subject: `AVIAN 2027 Registration ${status === 'confirmed' ? 'Confirmed' : 'Received'} — ${registration_code}`,
        html: `
          <div style="background:#080505;color:#EEE5D5;padding:32px;font-family:Georgia,serif;border:1px solid #A67C32;">
            <p style="color:#D4AF37;letter-spacing:3px;font-size:12px;text-transform:uppercase;">Department of Management Studies · AVASC Thanjavur</p>
            <h1 style="color:#F5DC9B;margin:8px 0 16px;">AVIAN 2027 — Official Registration</h1>
            <p>Dear ${participant_name},</p>
            <p>Your registration for <strong>AVIAN 2027</strong> has been recorded with Registration ID <strong>${registration_code}</strong>.</p>
            <p>Current Status: <strong style="color:#D4AF37;text-transform:uppercase;">${status}</strong></p>
            <p style="margin-top:24px;">
              <a href="${verifyUrl}" style="background:#D4AF37;color:#080505;padding:12px 24px;text-decoration:none;font-weight:bold;">
                View Verification Pass
              </a>
            </p>
            <p style="margin-top:28px;font-size:12px;color:#B8AC9B;">Annai Vailankanni Arts and Science College, Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007.</p>
          </div>
        `,
      }),
    });

    const data = await res.json();
    return new Response(JSON.stringify(data), { status: res.ok ? 200 : 502 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Email send failed.' }), { status: 500 });
  }
});
