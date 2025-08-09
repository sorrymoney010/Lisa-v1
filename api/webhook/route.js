// api/webhook/route.js
import { createClient } from '@supabase/supabase-js';
import { sendRewardEmail } from '../../lib/send-reward-email';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2022-11-15' });
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

export async function POST(req) {
  const sig = req.headers.get('stripe-signature');
  const payload = await req.text();

  let event;

  try {
    event = stripe.webhooks.constructEvent(payload, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const email = session.customer_email;
    const productId = session.metadata?.product_id;

    // Map product to points
    const pointsMap = { '10pts': 10, '25pts': 25, '50pts': 50 };
    const points = pointsMap[productId] || 0;

    // Fetch current user points
    const { data: user, error } = await supabase
      .from('users')
      .select('points')
      .eq('email', email)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.error('Supabase error:', error);
      return new Response('Database error', { status: 500 });
    }

    // Update user points
    await supabase
      .from('users')
      .upsert({
        email,
        points: (user?.points || 0) + points,
      });

    // Send reward email for unlocks
    if (points >= 25) {
      await sendRewardEmail(email, points);
    }
  }

  return new Response('OK', { status: 200 });
}