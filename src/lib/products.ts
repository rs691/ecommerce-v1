import type { Product } from '@/lib/types';

export const products: Product[] = [
  {
    id: 'prod_1',
    name: 'Artisan Oak Chair',
    slug: 'artisan-oak-chair',
    description: 'Experience comfort and style with our Artisan Oak Chair, handcrafted from sustainably sourced solid oak. Its timeless design and robust construction make it a perfect addition to any room.',
    price: 25000, // in cents
    imageId: '1',
    imageHint: 'wooden chair',
  },
  {
    id: 'prod_2',
    name: 'Heirloom Walnut Table',
    slug: 'heirloom-walnut-table',
    description: 'Gather your family around the Heirloom Walnut Table. This magnificent piece is built to last for generations, featuring rich walnut wood with a smooth, polished finish that highlights its natural grain.',
    price: 120000,
    imageId: '2',
    imageHint: 'wooden table',
  },
  {
    id: 'prod_3',
    name: 'Rustic Pine Bookshelf',
    slug: 'rustic-pine-bookshelf',
    description: 'Organize your favorite books on our Rustic Pine Bookshelf. With its sturdy construction and charmingly distressed finish, this bookshelf adds a touch of country elegance to your home library or living space.',
    price: 45000,
    imageId: '3',
    imageHint: 'wooden bookshelf',
  },
  {
    id: 'prod_4',
    name: 'Modern Maple Desk',
    slug: 'modern-maple-desk',
    description: 'Create an inspiring workspace with our Modern Maple Desk. Its clean lines, minimalist design, and smooth maple surface provide a perfect blend of functionality and contemporary aesthetics.',
    price: 75000,
    imageId: '4',
    imageHint: 'wooden desk',
  },
  {
    id: 'prod_5',
    name: 'Gourmet Cutting Board',
    slug: 'gourmet-cutting-board',
    description: 'A beautiful and durable cutting board made from a combination of cherry and maple wood. Perfect for any kitchen, it\'s gentle on knives and naturally antibacterial. Can be customized with engravings.',
    price: 8000,
    imageId: '5',
    imageHint: 'cutting board',
  },
  {
    id: 'prod_6',
    name: 'Hand-Carved Serving Bowl',
    slug: 'hand-carved-serving-bowl',
    description: 'This unique serving bowl is hand-carved from a single piece of olive wood, showcasing its stunning natural patterns. Ideal for salads, fruits, or as a decorative centerpiece.',
    price: 12000,
    imageId: '6',
    imageHint: 'wooden bowl',
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(p => p.slug === slug);
}

export const getFeaturedProducts = (): Product[] => {
    // Return first 4 products as featured
    return products.slice(0, 4);
}
