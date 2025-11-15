export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  imageId: string;
  imageHint: string;
};

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageId: string;
};
