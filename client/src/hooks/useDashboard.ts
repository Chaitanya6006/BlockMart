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
  const [completedOrders, setCompletedOrders] = useState(0);
  const [revenue, setRevenue] = useState(0);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      setLoading(true);

      const address = await getWalletAddress();

      // =========================
      // SELLER PRODUCTS
      // =========================

      const productIds =
        await getSellerProducts(address);

      const sellerProducts = await Promise.all(
        productIds.map(async (id: bigint) => {
          return await getProduct(Number(id));
        })
      );

      setProducts(sellerProducts);

      // =========================
      // SELLER ORDERS
      // =========================

      const orderIds =
        await getSellerOrders(address);

      let revenueEth = 0;
      let pending = 0;
      let completed = 0;

      for (const id of orderIds) {
        const order =
          await getOrder(Number(id));

        const status =
          Number(order.status);

        // Paid
        if (status === 1) {
          pending++;
        }

        // Shipped
        if (status === 2) {
          pending++;
        }

        // Completed
        if (
          status === 4 &&
          order.paymentReleased
        ) {
          completed++;

          revenueEth +=
            Number(order.totalPrice) / 1e18;
        }
      }

      setTotalOrders(orderIds.length);
      setPendingOrders(pending);
      setCompletedOrders(completed);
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

    totalProducts:
      products.length,

    totalOrders,

    pendingOrders,

    completedOrders,

    revenue,

    refresh: loadDashboard,
  };
}