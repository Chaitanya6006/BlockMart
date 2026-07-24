export interface Product {
  id: bigint;
  seller: string;

  name: string;
  description: string;
  image: string;

  price: bigint;
  stock: bigint;

  isActive: boolean;
  createdAt: bigint;
}