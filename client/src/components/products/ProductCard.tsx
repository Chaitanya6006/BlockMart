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
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
      <h3 className="text-xl font-semibold">
        Product #{product.id.toString()}
      </h3>

      <div className="mt-4">
        <p className="text-sm text-slate-400">Seller</p>
        <p className="break-all text-cyan-400">
          {product.seller}
        </p>
      </div>

      <div className="mt-4">
        <p className="text-sm text-slate-400">Price</p>
        <p>{Number(product.price) / 1e18} ETH</p>
      </div>

      <div className="mt-4">
        <p className="text-sm text-slate-400">Stock</p>
        <p>{product.stock.toString()}</p>
      </div>

      <button
        onClick={handleBuy}
        className="mt-6 w-full rounded-lg bg-cyan-500 py-3 font-semibold text-slate-900 transition hover:bg-cyan-400"
      >
        Buy Now
      </button>
    </div>
  );
}