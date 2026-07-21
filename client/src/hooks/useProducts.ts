import { useEffect, useState } from "react";
import {
  getProduct,
  getProductCount,
} from "../services/blockchain";
import type { Product } from "../types/product";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadProducts() {
    try {
      const count = await getProductCount();

      const list: Product[] = [];

      for (let i = 1; i <= count; i++) {
        const product = await getProduct(i);
        list.push(product);
      }

      setProducts(list);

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