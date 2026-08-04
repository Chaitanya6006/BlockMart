import { useEffect, useState } from "react";

import { getAllProducts } from "../services/blockchain";

import type { Product } from "../types/product";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadProducts() {
    try {
      const allProducts =
        await getAllProducts();

      const activeProducts =
        allProducts.filter(
          (product: Product) =>
            product.isActive
        );

      setProducts(activeProducts);

    } catch (error) {
      console.error(error);

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  return {
    products,
    loading,
    loadProducts,
  };
}