'use client';

import { useCart } from '@/lib/cart';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { SheetFooter, SheetClose } from '@/components/ui/sheet';

function formatPrice(price: number) {
  return (price / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export function CartSheet() {
  const { cart, cartCount, total, updateQuantity, removeFromCart } = useCart();

  const getImage = (imageId: string) => {
    return PlaceHolderImages.find(img => img.id === imageId);
  }

  if (cartCount === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center space-y-4">
        <ShoppingCart className="h-16 w-16 text-muted-foreground" />
        <p className="text-muted-foreground">Your cart is empty.</p>
        <SheetClose asChild>
          <Button asChild>
            <Link href="/products">Start Shopping</Link>
          </Button>
        </SheetClose>
      </div>
    );
  }
  
  return (
    <>
      <ScrollArea className="flex-1 my-4 px-6">
        <div className="flex flex-col gap-6">
          {cart.map(item => {
            const image = getImage(item.imageId);
            return (
              <div key={item.id} className="flex items-start gap-4">
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border">
                    {image && <Image src={image.imageUrl} alt={item.name} fill className="object-cover" data-ai-hint={image.imageHint} />}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
                  <div className="mt-2 flex items-center">
                    <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                      <Minus className="h-3 w-3" />
                    </Button>
                    <Input type="number" value={item.quantity} readOnly className="h-7 w-12 text-center border-transparent focus-visible:ring-0" />
                    <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            );
          })}
        </div>
      </ScrollArea>
      <SheetFooter className="mt-auto flex-col gap-4 p-6 bg-background border-t">
        <div className="flex justify-between font-semibold">
          <span>Subtotal</span>
          <span>{formatPrice(total)}</span>
        </div>
        <p className="text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
        <div className="flex gap-2">
            <SheetClose asChild>
                <Button variant="outline" className="w-full">Continue Shopping</Button>
            </SheetClose>
            <SheetClose asChild>
                <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href="/checkout">Checkout</Link>
                </Button>
            </SheetClose>
        </div>
      </SheetFooter>
    </>
  );
}
