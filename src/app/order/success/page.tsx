'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Stripe } from 'stripe';
import { getOrderDetails } from '@/app/actions';
import { useCart } from '@/lib/cart';
import { CheckCircle2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

function formatPrice(price: number) {
  return (price / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export default function OrderSuccessPage() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');
    const { clearCart } = useCart();
    const [session, setSession] = useState<Stripe.Checkout.Session | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        if (sessionId) {
            if (isMounted) {
              clearCart();
            }
            getOrderDetails(sessionId)
                .then(data => {
                    if (isMounted) {
                        setSession(data);
                        setLoading(false);
                    }
                })
                .catch(err => {
                    console.error(err);
                    if (isMounted) {
                        setLoading(false);
                    }
                });
        } else {
          setLoading(false)
        }
        return () => {
            isMounted = false;
        };
    }, [sessionId, clearCart]);

    if (!sessionId) {
      return (
        <div className="container py-24 flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl font-bold font-headline">Invalid Session.</h1>
          <p className="text-muted-foreground">Could not find a valid order session.</p>
          <Button asChild className="mt-4"><Link href="/">Go Home</Link></Button>
        </div>
      );
    }
    
    if (loading) {
        return (
            <div className="container py-24 flex flex-col items-center justify-center text-center">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <h1 className="text-2xl font-bold font-headline">Verifying your payment...</h1>
                <p className="text-muted-foreground">Please wait a moment.</p>
            </div>
        );
    }
    
    if (!session) {
         return (
            <div className="container py-24 flex flex-col items-center justify-center text-center">
                <h1 className="text-2xl font-bold font-headline">Order not found.</h1>
                <p className="text-muted-foreground">There was an issue retrieving your order details.</p>
                <Button asChild className="mt-4"><Link href="/">Go Home</Link></Button>
            </div>
        );
    }

    return (
        <div className="container py-12 max-w-2xl">
            <div className="flex flex-col items-center text-center mb-8">
                <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
                <h1 className="text-4xl font-bold font-headline">Thank you for your order!</h1>
                <p className="text-lg text-muted-foreground mt-2">
                    Your payment was successful. A confirmation email has been sent to {session.customer_details?.email}.
                </p>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {(session.line_items?.data || []).map(item => (
                            <div key={item.id} className="flex justify-between items-center">
                                <div>
                                    <p className="font-medium">{item.description}</p>
                                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                </div>
                                <p className="font-medium">{formatPrice(item.amount_total)}</p>
                            </div>
                        ))}
                    </div>
                    <Separator className="my-4" />
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total Paid</span>
                        <span>{formatPrice(session.amount_total || 0)}</span>
                    </div>
                </CardContent>
            </Card>

            <div className="mt-8 text-center">
                <Button asChild><Link href="/products">Continue Shopping</Link></Button>
            </div>
        </div>
    );
}
