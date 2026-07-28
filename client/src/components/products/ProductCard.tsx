import { Link } from "react-router-dom";
import type { Product } from "../../types/product";

interface ProductCardProps {
  product: Product;
  reload: () => Promise<void>;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-lg transition hover:scale-[1.02]">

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

        <h3 className="text-2xl font-bold text-white">
          {product.name}
        </h3>

        <p className="mt-3 line-clamp-3 text-slate-400">
          {product.description}
        </p>

        <div className="mt-5">
          <p className="text-sm text-slate-400">
            Seller
          </p>

          <p className="break-all text-cyan-400">
            {product.seller}
          </p>
        </div>

        <div className="mt-5 flex justify-between">

          <div>
            <p className="text-sm text-slate-400">
              Price
            </p>

            <p className="font-semibold text-white">
              {Number(product.price) / 1e18} ETH
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-400">
              Stock
            </p>

            <p className="font-semibold text-white">
              {product.stock.toString()}
            </p>
          </div>

        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-6 block w-full rounded-lg bg-cyan-500 py-3 text-center font-semibold text-slate-900 transition hover:bg-cyan-400"
        >
          View Details
        </Link>

      </div>

    </div>
  );
}