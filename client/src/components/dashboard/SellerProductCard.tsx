import type { Product } from "../../types/product";

interface Props {
  product: Product;
  onEdit: (id: number) => void;
  onDisable: (id: number) => void;
}

export default function SellerProductCard({
  product,
  onEdit,
  onDisable,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg transition hover:shadow-cyan-500/20">

      {/* Image */}

      <div className="flex h-60 items-center justify-center bg-slate-950 p-4">

        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
          onError={(e) => {
            e.currentTarget.src =
              "https://via.placeholder.com/500x500?text=No+Image";
          }}
        />

      </div>

      <div className="p-6">

        <div className="flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            {product.name}
          </h2>

          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              product.isActive
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >
            {product.isActive ? "Active" : "Inactive"}
          </span>

        </div>

        <p className="mt-3 line-clamp-2 text-slate-400">
          {product.description}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4">

          <div className="rounded-lg bg-slate-800 p-4">

            <p className="text-sm text-slate-400">
              Price
            </p>

            <p className="mt-1 text-xl font-bold text-cyan-400">
              {Number(product.price) / 1e18} ETH
            </p>

          </div>

          <div className="rounded-lg bg-slate-800 p-4">

            <p className="text-sm text-slate-400">
              Stock
            </p>

            <p className="mt-1 text-xl font-bold">
              {Number(product.stock)}
            </p>

          </div>

        </div>

        <div className="mt-6 flex gap-3">

          <button
            onClick={() => onEdit(Number(product.id))}
            className="flex-1 rounded-xl bg-cyan-500 py-3 font-bold text-slate-900 transition hover:bg-cyan-400"
          >
            Edit
          </button>

          <button
  onClick={() => onDisable(Number(product.id))}
  className={`flex-1 rounded-xl py-3 font-bold transition ${
    product.isActive
      ? "bg-red-600 hover:bg-red-500"
      : "bg-green-600 hover:bg-green-500"
  }`}
>
  {product.isActive ? "Disable" : "Enable"}
</button>

        </div>

      </div>

    </div>
  );
}