'use client';

import { useCart } from '@/lib/cart';
import { createCheckoutSession } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Loader2 } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

function formatPrice(price: number) {
  return (price / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export default function CheckoutPage() {
  const { cart, total } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const getImage = (imageId: string) => {
    return PlaceHolderImages.find(img => img.id === imageId);
  }

  const handleCheckout = async () => {
    setIsLoading(true);
    try {
      await createCheckoutSession(cart);
    } catch (error) {
      toast({
        title: 'Checkout Error',
        description: 'There was a problem redirecting to Stripe. Please try again.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="container py-12 max-w-4xl">
      <h1 className="text-4xl font-bold font-headline text-center mb-12">Checkout</h1>
      <Card>
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
          <CardDescription>Review your items before proceeding to payment.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {cart.map(item => {
            const image = getImage(item.imageId);
            return (
              <div key={item.id} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border">
                    {image && <Image src={image.imageUrl} alt={item.name} fill className="object-cover" data-ai-hint={image.imageHint} />}
                  </div>
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
              </div>
            );
          })}
          <Separator />
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg" onClick={handleCheckout} disabled={isLoading || cart.length === 0}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Proceed to Payment
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
