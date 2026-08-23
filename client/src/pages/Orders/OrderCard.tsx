import { useState } from "react";
import { OrderStatus } from "../../types/order";

interface Props {
  order: any;
  product: any;
  isBuyer: boolean;

  onMarkShipped: (
    id: number
  ) => Promise<string>;

  onConfirmDelivery: (
    id: number
  ) => Promise<string>;
}

export default function OrderCard({
  order,
  product,
  isBuyer,
  onMarkShipped,
  onConfirmDelivery,
}: Props) {

  const [loading, setLoading] = useState(false);

  const [transactionHash, setTransactionHash] =
    useState<string>("");

  const statusMap: Record<
    number,
    { text: string; color: string }
  > = {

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
    statusMap[Number(order.status)] ?? {
      text: "Unknown",
      color: "bg-slate-600",
    };

  function shortAddress(address: string) {

    if (!address) {
      return "Unknown";
    }

    return `${address.slice(
      0,
      6
    )}...${address.slice(-4)}`;
  }

  function shortHash(hash: string) {

    if (!hash) {
      return "";
    }

    return `${hash.slice(
      0,
      10
    )}...${hash.slice(-8)}`;
  }

  // =========================
  // MARK SHIPPED
  // =========================

  async function handleMarkShippedClick() {

    try {

      setLoading(true);
      setTransactionHash("");

      const hash =
        await onMarkShipped(
          Number(order.id)
        );

      setTransactionHash(hash);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  }

  // =========================
  // CONFIRM DELIVERY
  // =========================

  async function handleConfirmDeliveryClick() {

    try {

      setLoading(true);
      setTransactionHash("");

      const hash =
        await onConfirmDelivery(
          Number(order.id)
        );

      setTransactionHash(hash);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  }

  // =========================
  // COPY HASH
  // =========================

  async function copyHash() {

    if (!transactionHash) {
      return;
    }

    try {

      await navigator.clipboard.writeText(
        transactionHash
      );

      alert(
        "Transaction hash copied!"
      );

    } catch (error) {

      console.error(error);

    }
  }

  // =========================
  // UI
  // =========================

  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg">

      {/* IMAGE */}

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

      {/* CONTENT */}

      <div className="p-6">

        {/* TITLE + STATUS */}

        <div className="flex items-center justify-between gap-4">

          <h2 className="text-2xl font-bold">
            {product.name}
          </h2>

          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold ${status.color}`}
          >
            {status.text}
          </span>

        </div>

        {/* DESCRIPTION */}

        <p className="mt-3 line-clamp-2 text-slate-400">
          {product.description}
        </p>

        {/* ORDER INFORMATION */}

        <div className="mt-6 grid grid-cols-2 gap-4">

          {/* ORDER ID */}

          <div className="rounded-lg bg-slate-800 p-4">

            <p className="text-sm text-slate-400">
              Order ID
            </p>

            <p className="mt-1 text-lg font-bold">
              #{Number(order.id)}
            </p>

          </div>

          {/* QUANTITY */}

          <div className="rounded-lg bg-slate-800 p-4">

            <p className="text-sm text-slate-400">
              Quantity
            </p>

            <p className="mt-1 text-lg font-bold">
              {Number(order.quantity)}
            </p>

          </div>

          {/* TOTAL */}

          <div className="rounded-lg bg-slate-800 p-4">

            <p className="text-sm text-slate-400">
              Total
            </p>

            <p className="mt-1 text-lg font-bold text-cyan-400">
              {(
                Number(order.totalPrice) /
                1e18
              ).toFixed(4)}{" "}
              ETH
            </p>

          </div>

          {/* STOCK */}

          <div className="rounded-lg bg-slate-800 p-4">

            <p className="text-sm text-slate-400">
              Stock Left
            </p>

            <p className="mt-1 text-lg font-bold">
              {Number(product.stock)}
            </p>

          </div>

        </div>

        {/* BUYER / SELLER */}

        <div className="mt-5 rounded-lg bg-slate-800 p-4">

          <p className="text-sm text-slate-400">
            {isBuyer
              ? "Seller"
              : "Buyer"}
          </p>

          <p className="mt-2 font-mono text-cyan-400">

            {isBuyer
              ? shortAddress(
                  order.seller
                )
              : shortAddress(
                  order.buyer
                )}

          </p>

        </div>

        {/* =========================
            SELLER ACTION
        ========================= */}

        {!isBuyer &&
          Number(order.status) ===
            OrderStatus.Paid && (

            <button
              disabled={loading}
              onClick={
                handleMarkShippedClick
              }
              className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-lg font-bold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {loading
                ? "Processing..."
                : "Mark Shipped"}

            </button>

          )}

        {/* =========================
            BUYER ACTION
        ========================= */}

        {isBuyer &&
          Number(order.status) ===
            OrderStatus.Shipped && (

            <button
              disabled={loading}
              onClick={
                handleConfirmDeliveryClick
              }
              className="mt-6 w-full rounded-xl bg-green-600 py-3 text-lg font-bold transition hover:bg-green-500 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {loading
                ? "Processing..."
                : "Confirm Delivery"}

            </button>

          )}

        {/* =========================
            TRANSACTION HASH
        ========================= */}

        {transactionHash && (

          <div className="mt-6 rounded-2xl border border-cyan-500/40 bg-slate-950 p-5">

            {/* HEADER */}

            <div className="flex items-center gap-2">

              <span className="text-xl">
                ✓
              </span>

              <h3 className="text-lg font-bold text-cyan-400">
                Transaction Confirmed
              </h3>

            </div>

            <p className="mt-2 text-sm text-slate-400">
              This order action was successfully
              recorded on the Sepolia blockchain.
            </p>

            {/* HASH */}

            <div className="mt-4 rounded-xl bg-slate-900 p-4">

              <p className="text-sm text-slate-400">
                Transaction Hash
              </p>

              <p
                className="mt-2 break-all font-mono text-sm text-cyan-400"
                title={transactionHash}
              >
                {shortHash(
                  transactionHash
                )}
              </p>

            </div>

            {/* BUTTONS */}

            <div className="mt-4 grid gap-3 sm:grid-cols-2">

              {/* ETHERSCAN */}

              <a
                href={`https://sepolia.etherscan.io/tx/${transactionHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-cyan-500 px-4 py-3 text-center font-bold text-slate-900 transition hover:bg-cyan-400"
              >
                View on Etherscan ↗
              </a>

              {/* COPY */}

              <button
                onClick={copyHash}
                className="rounded-xl bg-slate-800 px-4 py-3 font-bold transition hover:bg-slate-700"
              >
                Copy Hash
              </button>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}