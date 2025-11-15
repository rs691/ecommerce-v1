import { getProductBySlug, products } from '@/lib/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AddToCartButton } from '@/components/products/AddToCartButton';
import { Separator } from '@/components/ui/separator';

type Props = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return products.map(product => ({
    slug: product.slug,
  }));
}

function formatPrice(price: number) {
  return (price / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const image = PlaceHolderImages.find(img => img.id === product.imageId);

  return (
    <div className="container mx-auto max-w-5xl py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square w-full overflow-hidden rounded-lg shadow-lg">
          {image && (
            <Image
              src={image.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
        </div>
        <div className="flex flex-col">
          <h1 className="text-3xl lg:text-4xl font-bold font-headline">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold text-primary">{formatPrice(product.price)}</p>
          <Separator className="my-6" />
          <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
