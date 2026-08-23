import { useEffect, useMemo, useState } from "react";

import {
  getBuyerOrders,
  getSellerOrders,
  getOrder,
  getProduct,
  getWalletAddress,
  markShipped,
  confirmDelivery,
} from "../../services/blockchain";

import OrderCard from "./OrderCard";

interface FullOrder {
  order: any;
  product: any;
}

export default function Orders() {
  const [buyerOrders, setBuyerOrders] = useState<FullOrder[]>([]);
  const [sellerOrders, setSellerOrders] = useState<FullOrder[]>([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders(showRefreshLoader = false) {
    try {
      if (showRefreshLoader) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const address = await getWalletAddress();

      const [buyerIds, sellerIds] = await Promise.all([
        getBuyerOrders(address),
        getSellerOrders(address),
      ]);

      // =========================
      // BUYER ORDERS
      // =========================

      const buyerData = await Promise.all(
        buyerIds.map(async (id: bigint) => {
          const order = await getOrder(Number(id));

          const product = await getProduct(
            Number(order.productId)
          );

          return {
            order,
            product,
          };
        })
      );

      // =========================
      // SELLER ORDERS
      // =========================

      const sellerData = await Promise.all(
        sellerIds.map(async (id: bigint) => {
          const order = await getOrder(Number(id));

          const product = await getProduct(
            Number(order.productId)
          );

          return {
            order,
            product,
          };
        })
      );

      setBuyerOrders(buyerData);
      setSellerOrders(sellerData);
    } catch (err) {
      console.error(err);
      alert("Failed to load orders.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  // =========================
  // MARK SHIPPED
  // =========================

  async function handleMarkShipped(
    id: number
  ): Promise<string> {
    try {
      const tx = await markShipped(id);

      await loadOrders(true);

      return tx.hash;
    } catch (err) {
      console.error(err);

      alert("Failed to mark shipped.");

      throw err;
    }
  }

  // =========================
  // CONFIRM DELIVERY
  // =========================

  async function handleConfirmDelivery(
    id: number
  ): Promise<string> {
    try {
      const tx = await confirmDelivery(id);

      await loadOrders(true);

      return tx.hash;
    } catch (err) {
      console.error(err);

      alert("Failed to confirm delivery.");

      throw err;
    }
  }

  // =========================
  // ORDER SUMMARY
  // =========================

  const allOrders = useMemo(
    () => [...buyerOrders, ...sellerOrders],
    [buyerOrders, sellerOrders]
  );

  const paidOrders = useMemo(
    () =>
      allOrders.filter(
        (item) => Number(item.order.status) === 1
      ).length,
    [allOrders]
  );

  const shippedOrders = useMemo(
    () =>
      allOrders.filter(
        (item) => Number(item.order.status) === 2
      ).length,
    [allOrders]
  );

  const completedOrders = useMemo(
    () =>
      allOrders.filter(
        (item) => Number(item.order.status) === 4
      ).length,
    [allOrders]
  );

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <h1 className="text-3xl font-bold">
          Loading Orders...
        </h1>
      </section>
    );
  }

  // =========================
  // UI
  // =========================

  return (
    <section className="min-h-screen bg-slate-950 px-6 py-10 text-white">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <div>
            <h1 className="text-4xl font-bold">
              My Orders
            </h1>

            <p className="mt-2 text-slate-400">
              Manage your purchases and seller orders.
            </p>
          </div>

          <button
            onClick={() => loadOrders(true)}
            disabled={refreshing}
            className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-slate-900 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {refreshing
              ? "Refreshing..."
              : "Refresh Orders"}
          </button>

        </div>

        {/* SUMMARY */}

        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Total Orders
            </p>

            <p className="mt-2 text-3xl font-bold">
              {allOrders.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Paid
            </p>

            <p className="mt-2 text-3xl font-bold text-yellow-400">
              {paidOrders}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Shipped
            </p>

            <p className="mt-2 text-3xl font-bold text-blue-400">
              {shippedOrders}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <p className="text-sm text-slate-400">
              Completed
            </p>

            <p className="mt-2 text-3xl font-bold text-emerald-400">
              {completedOrders}
            </p>
          </div>

        </div>

        {/* ORDERS */}

        <div className="grid gap-10 lg:grid-cols-2">

          {/* =========================
              BUYER ORDERS
          ========================= */}

          <div>

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-bold text-cyan-400">
                Buyer Orders
              </h2>

              <span className="rounded-full bg-slate-800 px-4 py-1 text-sm font-semibold">
                {buyerOrders.length}
              </span>

            </div>

            {buyerOrders.length === 0 ? (

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">

                <h3 className="text-xl font-bold">
                  No Buyer Orders
                </h3>

                <p className="mt-2 text-slate-400">
                  Products you purchase will appear here.
                </p>

              </div>

            ) : (

              buyerOrders.map((item) => (

                <OrderCard
                  key={Number(item.order.id)}
                  order={item.order}
                  product={item.product}
                  isBuyer={true}
                  onMarkShipped={handleMarkShipped}
                  onConfirmDelivery={
                    handleConfirmDelivery
                  }
                />

              ))

            )}

          </div>

          {/* =========================
              SELLER ORDERS
          ========================= */}

          <div>

            <div className="mb-6 flex items-center justify-between">

              <h2 className="text-2xl font-bold text-cyan-400">
                Seller Orders
              </h2>

              <span className="rounded-full bg-slate-800 px-4 py-1 text-sm font-semibold">
                {sellerOrders.length}
              </span>

            </div>

            {sellerOrders.length === 0 ? (

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">

                <h3 className="text-xl font-bold">
                  No Seller Orders
                </h3>

                <p className="mt-2 text-slate-400">
                  Orders for your products will appear here.
                </p>

              </div>

            ) : (

              sellerOrders.map((item) => (

                <OrderCard
                  key={Number(item.order.id)}
                  order={item.order}
                  product={item.product}
                  isBuyer={false}
                  onMarkShipped={handleMarkShipped}
                  onConfirmDelivery={
                    handleConfirmDelivery
                  }
                />

              ))

            )}

          </div>

        </div>

      </div>

    </section>
  );
}