// Supabase Edge Function: razorpay-webhook
// Verifies X-Razorpay-Signature (HMAC-SHA256) and processes payment confirmation idempotently.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.4';

async function verifySignature(payload: string, signature: string, secret: string): Promise<boolean> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuffer = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  const computed = Array.from(new Uint8Array(sigBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return computed === signature;
}

Deno.serve(async (req) => {
  try {
    const webhookSecret = Deno.env.get('RAZORPAY_WEBHOOK_SECRET');
    const signature = req.headers.get('x-razorpay-signature') ?? '';
    const rawBody = await req.text();

    if (!webhookSecret || !(await verifySignature(rawBody, signature, webhookSecret))) {
      return new Response(JSON.stringify({ error: 'Invalid webhook signature.' }), { status: 401 });
    }

    const event = JSON.parse(rawBody);
    const providerEventId = req.headers.get('x-razorpay-event-id') ?? `${event.event}:${event.payload?.payment?.entity?.id}`;
    const paymentEntity = event.payload?.payment?.entity;

    if (event.event === 'payment.captured' && paymentEntity?.order_id) {
      const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

      // Idempotency check
      const { data: existing } = await supabase
        .from('payments')
        .select('id, registration_id, status')
        .eq('provider_event_id', providerEventId)
        .maybeSingle();

      if (existing) {
        return new Response(JSON.stringify({ received: true, duplicate: true }), { status: 200 });
      }

      const { data: payment } = await supabase
        .from('payments')
        .update({
          status: 'paid',
          razorpay_payment_id: paymentEntity.id,
          provider_event_id: providerEventId,
          verified_at: new Date().toISOString(),
        })
        .eq('razorpay_order_id', paymentEntity.order_id)
        .select('registration_id')
        .single();

      if (payment?.registration_id) {
        await supabase
          .from('registrations')
          .update({ status: 'confirmed', payment_status: 'paid' })
          .eq('id', payment.registration_id);

        await supabase
          .from('event_registrations')
          .update({ status: 'confirmed' })
          .eq('registration_id', payment.registration_id);
      }
    }

    return new Response(JSON.stringify({ received: true }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Webhook processing failed.' }), { status: 500 });
  }
});
