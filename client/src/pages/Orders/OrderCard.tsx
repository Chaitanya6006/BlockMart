import { useState } from "react";
import { OrderStatus } from "../../types/order";

interface Props {
  order: any;
  product: any;
  isBuyer: boolean;
  onMarkShipped: (id: number) => Promise<void>;
  onConfirmDelivery: (id: number) => Promise<void>;
}

export default function OrderCard({
  order,
  product,
  isBuyer,
  onMarkShipped,
  onConfirmDelivery,
}: Props) {
  const [loading, setLoading] = useState(false);

  const statusMap: Record<number, { text: string; color: string }> = {
    [OrderStatus.Created]: {
      text: "Created",
      color: "bg-gray-600",
    },
    [OrderStatus.Paid]: {
      text: "Paid",
      color: "bg-yellow-500 text-black",
    },
    [OrderStatus.Shipped]: {
      text: "Shipped",
      color: "bg-blue-500",
    },
    [OrderStatus.Delivered]: {
      text: "Delivered",
      color: "bg-green-500",
    },
    [OrderStatus.Completed]: {
      text: "Completed",
      color: "bg-emerald-600",
    },
    [OrderStatus.Disputed]: {
      text: "Disputed",
      color: "bg-red-600",
    },
    [OrderStatus.Refunded]: {
      text: "Refunded",
      color: "bg-purple-600",
    },
  };

  const status =
    statusMap[Number(order.status)] ??
    {
      text: "Unknown",
      color: "bg-slate-600",
    };

  function shortAddress(address: string) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }

  async function handleMarkShippedClick() {
    try {
      setLoading(true);
      await onMarkShipped(Number(order.id));
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmDeliveryClick() {
    try {
      setLoading(true);
      await onConfirmDelivery(Number(order.id));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">

      <div className="flex h-64 items-center justify-center bg-slate-950 p-4">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
          onError={(e) => {
            e.currentTarget.src =
              "https://via.placeholder.com/600x400?text=No+Image";
          }}
        />
      </div>

      <div className="p-6">

        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {product.name}
          </h2>

          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold ${status.color}`}
          >
            {status.text}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-slate-400">
          {product.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4">

          <div className="rounded-lg bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Order ID</p>
            <p className="mt-1 text-lg font-bold">
              #{Number(order.id)}
            </p>
          </div>

          <div className="rounded-lg bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Quantity</p>
            <p className="mt-1 text-lg font-bold">
              {Number(order.quantity)}
            </p>
          </div>

          <div className="rounded-lg bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Total</p>
            <p className="mt-1 text-lg font-bold text-cyan-400">
              {Number(order.totalPrice) / 1e18} ETH
            </p>
          </div>

          <div className="rounded-lg bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Stock Left</p>
            <p className="mt-1 text-lg font-bold">
              {Number(product.stock)}
            </p>
          </div>

        </div>

        <div className="mt-5 rounded-lg bg-slate-800 p-4">
          <p className="text-sm text-slate-400">
            {isBuyer ? "Seller" : "Buyer"}
          </p>

          <p className="mt-2 font-mono text-cyan-400">
            {isBuyer
              ? shortAddress(order.seller)
              : shortAddress(order.buyer)}
          </p>
        </div>

        {!isBuyer &&
          Number(order.status) === OrderStatus.Paid && (
            <button
              disabled={loading}
              onClick={handleMarkShippedClick}
              className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-lg font-bold transition hover:bg-blue-500 disabled:opacity-50"
            >
              {loading
                ? "Processing..."
                : "Mark Shipped"}
            </button>
          )}

        {isBuyer &&
          Number(order.status) === OrderStatus.Shipped && (
            <button
              disabled={loading}
              onClick={handleConfirmDeliveryClick}
              className="mt-6 w-full rounded-xl bg-green-600 py-3 text-lg font-bold transition hover:bg-green-500 disabled:opacity-50"
            >
              {loading
                ? "Processing..."
                : "Confirm Delivery"}
            </button>
          )}

      </div>
    </div>
  );
}