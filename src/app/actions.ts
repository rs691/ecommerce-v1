'use server';

import { z } from 'zod';
import Stripe from 'stripe';
import type { CartItem } from '@/lib/types';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

const inquirySchema = z.object({
  name: z.string(),
  email: z.string().email(),
  projectType: z.string(),
  description: z.string(),
});

export async function submitCustomInquiry(values: z.infer<typeof inquirySchema>) {
  console.log('New custom inquiry submitted:', values);
  // In a real app, you would save this to a database, send an email, etc.
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
  return { success: true, message: 'Inquiry received!' };
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function createCheckoutSession(items: CartItem[]) {
  const origin = headers().get('origin') || 'http://localhost:9002';

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: items.map(item => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
        },
        unit_amount: item.price,
      },
      quantity: item.quantity,
    })),
    mode: 'payment',
    success_url: `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/`,
  });

  if (session.url) {
    redirect(session.url);
  } else {
    throw new Error('Could not create Stripe checkout session.');
  }
}

export async function getOrderDetails(sessionId: string) {
    if (!sessionId) {
        throw new Error('Session ID is required.');
    }
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
        expand: ['line_items.data.price.product'],
    });
    return session;
}
