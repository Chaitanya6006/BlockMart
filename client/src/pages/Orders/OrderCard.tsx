import { OrderStatus } from "../../types/order";

interface Props {
  order: any;
  product: any;
  isBuyer: boolean;
  onMarkShipped: (id: number) => void;
  onConfirmDelivery: (id: number) => void;
}

export default function OrderCard({
  order,
  product,
  isBuyer,
  onMarkShipped,
  onConfirmDelivery,
}: Props) {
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

  const status = statusMap[Number(order.status)];

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">

      <img
        src={product.image}
        alt={product.name}
        className="h-56 w-full object-cover"
        onError={(e) => {
          e.currentTarget.src =
            "https://via.placeholder.com/600x400?text=No+Image";
        }}
      />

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

        <p className="mt-3 text-slate-400 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4">

          <div className="rounded-lg bg-slate-800 p-4">
            <p className="text-sm text-slate-400">
              Order ID
            </p>

            <p className="mt-1 text-lg font-bold">
              #{Number(order.id)}
            </p>
          </div>

          <div className="rounded-lg bg-slate-800 p-4">
            <p className="text-sm text-slate-400">
              Quantity
            </p>

            <p className="mt-1 text-lg font-bold">
              {Number(order.quantity)}
            </p>
          </div>

          <div className="rounded-lg bg-slate-800 p-4">
            <p className="text-sm text-slate-400">
              Total
            </p>

            <p className="mt-1 text-lg font-bold text-cyan-400">
              {Number(order.totalPrice) / 1e18} ETH
            </p>
          </div>

          <div className="rounded-lg bg-slate-800 p-4">
            <p className="text-sm text-slate-400">
              Stock Left
            </p>

            <p className="mt-1 text-lg font-bold">
              {Number(product.stock)}
            </p>
          </div>

        </div>

        {!isBuyer &&
          Number(order.status) === OrderStatus.Paid && (
            <button
              onClick={() =>
                onMarkShipped(Number(order.id))
              }
              className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-lg font-bold transition hover:bg-blue-500"
            >
              Mark Shipped
            </button>
          )}

        {isBuyer &&
          Number(order.status) ===
            OrderStatus.Shipped && (
            <button
              onClick={() =>
                onConfirmDelivery(Number(order.id))
              }
              className="mt-6 w-full rounded-xl bg-green-600 py-3 text-lg font-bold transition hover:bg-green-500"
            >
              Confirm Delivery
            </button>
          )}

      </div>

    </div>
  );
}