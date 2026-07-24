import type { Product } from "../../types/product";
import { buyProduct } from "../../services/blockchain";

interface ProductCardProps {
  product: Product;
  reload: () => Promise<void>;
}

export default function ProductCard({
  product,
  reload,
}: ProductCardProps) {

  async function handleBuy() {
    try {
      const priceInEth = (Number(product.price) / 1e18).toString();

      await buyProduct(
        Number(product.id),
        1,
        priceInEth
      );

      alert("Product purchased successfully!");

      await reload();

    } catch (error) {
      console.error(error);
      alert("Purchase failed.");
    }
  }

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

        <p className="mt-3 text-slate-400">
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

            <p className="font-semibold">
              {Number(product.price) / 1e18} ETH
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-400">
              Stock
            </p>

            <p className="font-semibold">
              {product.stock.toString()}
            </p>
          </div>

        </div>

        <button
          onClick={handleBuy}
          disabled={!product.isActive || product.stock === 0n}
          className="mt-6 w-full rounded-lg bg-cyan-500 py-3 font-semibold text-slate-900 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          {!product.isActive
            ? "Inactive"
            : product.stock === 0n
            ? "Out of Stock"
            : "Buy Now"}
        </button>

      </div>

    </div>
  );
}