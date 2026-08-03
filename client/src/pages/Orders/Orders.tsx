import { useEffect, useState } from "react";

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

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      setLoading(true);

      const address = await getWalletAddress();

      const [buyerIds, sellerIds] = await Promise.all([
        getBuyerOrders(address),
        getSellerOrders(address),
      ]);

      const buyerData = await Promise.all(
        buyerIds.map(async (id: bigint) => {
          const order = await getOrder(Number(id));
          const product = await getProduct(Number(order.productId));

          return { order, product };
        })
      );

      const sellerData = await Promise.all(
        sellerIds.map(async (id: bigint) => {
          const order = await getOrder(Number(id));
          const product = await getProduct(Number(order.productId));

          return { order, product };
        })
      );

      setBuyerOrders(buyerData);
      setSellerOrders(sellerData);
    } catch (err) {
      console.error(err);
      alert("Failed to load orders.");
    } finally {
      setLoading(false);
    }
  }

  async function handleMarkShipped(id: number) {
    try {
      await markShipped(id);

      alert("Order marked as shipped.");

      await loadOrders();
    } catch (err) {
      console.error(err);
      alert("Failed to mark shipped.");
    }
  }

  async function handleConfirmDelivery(id: number) {
    try {
      await confirmDelivery(id);

      alert("Delivery confirmed.");

      await loadOrders();
    } catch (err) {
      console.error(err);
      alert("Failed to confirm delivery.");
    }
  }

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <h1 className="text-3xl font-bold">
          Loading Orders...
        </h1>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 px-6 py-10 text-white">

      <div className="mx-auto max-w-7xl">

        <h1 className="mb-10 text-4xl font-bold">
          My Orders
        </h1>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Buyer */}

          <div>

            <h2 className="mb-6 text-2xl font-bold text-cyan-400">
              Buyer Orders
            </h2>

            {buyerOrders.length === 0 ? (
              <div className="rounded-xl bg-slate-900 p-8 text-center text-slate-400">
                No Buyer Orders Found
              </div>
            ) : (
              buyerOrders.map((item) => (
                <OrderCard
                  key={Number(item.order.id)}
                  order={item.order}
                  product={item.product}
                  isBuyer
                  onMarkShipped={handleMarkShipped}
                  onConfirmDelivery={handleConfirmDelivery}
                />
              ))
            )}

          </div>

          {/* Seller */}

          <div>

            <h2 className="mb-6 text-2xl font-bold text-cyan-400">
              Seller Orders
            </h2>

            {sellerOrders.length === 0 ? (
              <div className="rounded-xl bg-slate-900 p-8 text-center text-slate-400">
                No Seller Orders Found
              </div>
            ) : (
              sellerOrders.map((item) => (
                <OrderCard
                  key={Number(item.order.id)}
                  order={item.order}
                  product={item.product}
                  isBuyer={false}
                  onMarkShipped={handleMarkShipped}
                  onConfirmDelivery={handleConfirmDelivery}
                />
              ))
            )}

          </div>

        </div>

      </div>

    </section>
  );
}