import ProductCard from "./ProductCard";
import type { Product } from "../../types/product";
interface ProductGridProps {
  products: Product[];
  loading: boolean;
  reload: () => Promise<void>;
}

export default function ProductGrid({
  products,
  loading,
  reload,
}: ProductGridProps) {
  if (loading) {
    return (
      <p className="text-slate-400">
        Loading products...
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <p className="text-slate-400">
        No products available.
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id.toString()}
          product={product}
          reload={reload}
        />
      ))}
    </div>
  );
}