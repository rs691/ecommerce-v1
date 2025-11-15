import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

interface ProductCardProps {
  product: Product;
}

function formatPrice(price: number) {
  return (price / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export function ProductCard({ product }: ProductCardProps) {
  const image = PlaceHolderImages.find(img => img.id === product.imageId);

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className="aspect-h-4 aspect-w-3 w-full overflow-hidden">
          {image && (
            <Image
              src={image.imageUrl}
              alt={product.name}
              width={600}
              height={800}
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
        <CardContent className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="mt-2 text-lg font-headline text-foreground">{product.name}</h3>
          </div>
          <p className="mt-4 text-lg font-semibold text-primary">{formatPrice(product.price)}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
