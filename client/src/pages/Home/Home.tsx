import ProductGrid from "../../components/products/ProductGrid";
import { useProducts } from "../../hooks/useProducts";

export default function Home() {
  const {
    products,
    loading,
    loadProducts,
  } = useProducts();

  return (
    <section className="min-h-screen bg-slate-950 text-white">

      {/* Hero Section */}

      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">

        <h1 className="text-6xl font-bold">
          BlockMart
        </h1>

        <p className="mt-6 max-w-2xl text-xl text-slate-400">
          Buy and Sell Products Securely using Ethereum Blockchain.
        </p>

        <div className="mt-10 flex gap-5">

          <button className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-900 hover:bg-cyan-400">
            Explore
          </button>

          <button className="rounded-lg border border-cyan-500 px-6 py-3 text-cyan-400 hover:bg-cyan-500 hover:text-black">
            Sell Product
          </button>

        </div>

      </div>

      {/* Products */}

      <div className="mx-auto max-w-6xl px-6 pb-16">

        <h2 className="mb-8 text-3xl font-bold">
          Latest Products
        </h2>

        <ProductGrid
          products={products}
          loading={loading}
          reload={loadProducts}
        />

      </div>

    </section>
  );
}