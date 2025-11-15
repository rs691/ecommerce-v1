import { products } from '@/lib/products';
import { ProductCard } from '@/components/products/ProductCard';

export default function ProductsPage() {
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold font-headline text-center mb-12">Our Collection</h1>
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
