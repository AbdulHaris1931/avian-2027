// Supabase Edge Function: create-razorpay-order
// Creates a verified Razorpay order server-side; never exposes RAZORPAY_KEY_SECRET to browser.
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
    const keyId = Deno.env.get('RAZORPAY_KEY_ID');
    const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET');
    if (!keyId || !keySecret) {
      return new Response(JSON.stringify({ error: 'Razorpay credentials are not configured on the server.' }), {
        status: 503,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { registration_id } = await req.json();
    const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

    const { data: reg, error: regErr } = await supabase
      .from('registrations')
      .select('id, registration_code, total_fee_inr')
      .eq('id', registration_id)
      .single();

    if (regErr || !reg || reg.total_fee_inr <= 0) {
      return new Response(JSON.stringify({ error: 'Valid payable registration not found.' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const authToken = btoa(`${keyId}:${keySecret}`);
    const orderRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: reg.total_fee_inr * 100,
        currency: 'INR',
        receipt: reg.registration_code,
        notes: { registration_id: reg.id, registration_code: reg.registration_code },
      }),
    });

    const order = await orderRes.json();
    if (!orderRes.ok) {
      return new Response(JSON.stringify({ error: order?.error?.description ?? 'Razorpay order creation failed.' }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    await supabase
      .from('payments')
      .update({ razorpay_order_id: order.id })
      .eq('registration_id', reg.id);

    return new Response(JSON.stringify({ order_id: order.id, amount: order.amount, currency: order.currency, key_id: keyId }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Server error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
