import { useEffect, useState } from "react";

import {
  getWalletAddress,
  getSellerProducts,
  getProduct,
  getSellerOrders,
  getOrder,
} from "../services/blockchain";

import type { Product } from "../types/product";

export default function useDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [totalOrders, setTotalOrders] = useState(0);
  const [pendingOrders, setPendingOrders] = useState(0);
  const [revenue, setRevenue] = useState(0);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      setLoading(true);

      const address = await getWalletAddress();

      // Seller Products
      const productIds = await getSellerProducts(address);

      const sellerProducts = await Promise.all(
        productIds.map(async (id: bigint) => {
          return await getProduct(Number(id));
        })
      );

      setProducts(sellerProducts);

      // Seller Orders
      const orderIds = await getSellerOrders(address);

      let revenueEth = 0;
      let pending = 0;

      for (const id of orderIds) {
        const order = await getOrder(Number(id));

        revenueEth += Number(order.totalPrice) / 1e18;

        if (Number(order.status) === 1) {
          pending++;
        }
      }

      setTotalOrders(orderIds.length);
      setPendingOrders(pending);
      setRevenue(revenueEth);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,

    products,

    totalProducts: products.length,

    totalOrders,

    pendingOrders,

    revenue,

    refresh: loadDashboard,
  };
}