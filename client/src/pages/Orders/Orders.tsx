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

      const buyerIds = await getBuyerOrders(address);
      const sellerIds = await getSellerOrders(address);

      const buyerData = await Promise.all(
        buyerIds.map(async (id: bigint) => {
          const order = await getOrder(Number(id));
          const product = await getProduct(Number(order.productId));

          return {
            order,
            product,
          };
        })
      );

      const sellerData = await Promise.all(
        sellerIds.map(async (id: bigint) => {
          const order = await getOrder(Number(id));
          const product = await getProduct(Number(order.productId));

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
    } finally {
      setLoading(false);
    }
  }

  async function handleMarkShipped(id: number) {
    try {
      await markShipped(id);
      await loadOrders();
    } catch (err) {
      console.error(err);
      alert("Failed to mark shipped.");
    }
  }

  async function handleConfirmDelivery(id: number) {
    try {
      await confirmDelivery(id);
      await loadOrders();
    } catch (err) {
      console.error(err);
      alert("Failed to confirm delivery.");
    }
  }

  if (loading) {
    return (
      <section className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <h1 className="text-3xl font-bold">
          Loading Orders...
        </h1>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-10">
          My Orders
        </h1>

        <div className="grid lg:grid-cols-2 gap-10">

          <div>
            <h2 className="text-2xl font-bold mb-6 text-cyan-400">
              Buyer Orders
            </h2>

            {buyerOrders.length === 0 ? (
              <div className="rounded-xl bg-slate-900 p-6">
                No Buyer Orders
              </div>
            ) : (
              buyerOrders.map((item) => (
                <OrderCard
                  key={Number(item.order.id)}
                  order={item.order}
                  product={item.product}
                  isBuyer={true}
                  onMarkShipped={handleMarkShipped}
                  onConfirmDelivery={handleConfirmDelivery}
                />
              ))
            )}
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 text-cyan-400">
              Seller Orders
            </h2>

            {sellerOrders.length === 0 ? (
              <div className="rounded-xl bg-slate-900 p-6">
                No Seller Orders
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