import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buyProduct, getProduct } from "../../services/blockchain";

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const [purchaseTxHash, setPurchaseTxHash] =
    useState<string>("");

  async function loadProduct() {
    try {
      if (!id) return;

      const data = await getProduct(Number(id));

      setProduct(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load product.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProduct();
  }, [id]);

  const pricePerItem = useMemo(() => {
    if (!product) return 0;

    return Number(product.price) / 1e18;
  }, [product]);

  const totalPrice = useMemo(() => {
    return pricePerItem * quantity;
  }, [pricePerItem, quantity]);

  async function handleBuy() {
    if (!product) return;

    try {
      setBuying(true);
      setPurchaseTxHash("");

      const tx = await buyProduct(
        Number(product.id),
        quantity,
        totalPrice.toString()
      );

      // Transaction hash
      setPurchaseTxHash(tx.hash);

      alert("Product purchased successfully!");

      await loadProduct();
    } catch (error) {
      console.error(error);
      alert("Purchase failed.");
    } finally {
      setBuying(false);
    }
  }

  function copySeller() {
    navigator.clipboard.writeText(product.seller);
    alert("Seller address copied!");
  }

  function copyTransactionHash() {
    if (!purchaseTxHash) return;

    navigator.clipboard.writeText(purchaseTxHash);

    alert("Transaction hash copied!");
  }

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <h1 className="text-3xl font-bold">
          Loading Product...
        </h1>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <h1 className="text-3xl font-bold">
          Product not found.
        </h1>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 px-6 py-12 text-white">

      <div className="mx-auto max-w-7xl">

        <button
          onClick={() => navigate(-1)}
          className="mb-8 rounded-lg border border-cyan-500 px-5 py-2 text-cyan-400 transition hover:bg-cyan-500 hover:text-black"
        >
          ← Back
        </button>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Image */}

          <div className="flex h-[600px] items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 p-8">

            <img
              src={product.image}
              alt={product.name}
              className="max-h-full max-w-full object-contain transition duration-300 hover:scale-105"
              onError={(e) => {
                e.currentTarget.src =
                  "https://via.placeholder.com/700x700?text=No+Image";
              }}
            />

          </div>

          {/* Product Details */}

          <div>

            <h1 className="text-5xl font-bold">
              {product.name}
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              {product.description}
            </p>

            {/* Product Info */}

            <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">

              <div className="flex items-center justify-between border-b border-slate-800 pb-4">

                <span className="text-lg text-slate-400">
                  Price
                </span>

                <span className="text-3xl font-bold text-cyan-400">
                  {pricePerItem} ETH
                </span>

              </div>

              <div className="mt-5 flex items-center justify-between border-b border-slate-800 pb-4">

                <span className="text-lg text-slate-400">
                  Stock
                </span>

                <span className="text-xl font-semibold">
                  {product.stock.toString()}
                </span>

              </div>

              <div className="mt-5">

                <div className="flex items-center justify-between">

                  <span className="text-lg text-slate-400">
                    Seller
                  </span>

                  <button
                    onClick={copySeller}
                    className="rounded-lg bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-900 hover:bg-cyan-400"
                  >
                    Copy
                  </button>

                </div>

                <p className="mt-3 break-all text-cyan-400">
                  {product.seller}
                </p>

              </div>

            </div>

            {/* Quantity */}

            <div className="mt-8">

              <h3 className="mb-4 text-xl font-semibold">
                Quantity
              </h3>

              <div className="flex w-fit items-center overflow-hidden rounded-xl border border-slate-700">

                <button
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  className="px-5 py-3 text-xl hover:bg-slate-800"
                >
                  −
                </button>

                <div className="border-x border-slate-700 px-8 py-3 text-xl">
                  {quantity}
                </div>

                <button
                  onClick={() =>
                    setQuantity((q) =>
                      Math.min(
                        Number(product.stock),
                        q + 1
                      )
                    )
                  }
                  className="px-5 py-3 text-xl hover:bg-slate-800"
                >
                  +
                </button>

              </div>

            </div>

            {/* Total */}

            <div className="mt-8 rounded-xl bg-slate-900 p-6">

              <div className="flex justify-between text-lg">

                <span className="text-slate-400">
                  Total Price
                </span>

                <span className="text-2xl font-bold text-cyan-400">
                  {totalPrice.toFixed(4)} ETH
                </span>

              </div>

            </div>

            {/* Buy */}

            <button
              onClick={handleBuy}
              disabled={
                buying ||
                !product.isActive ||
                Number(product.stock) === 0
              }
              className="mt-8 w-full rounded-xl bg-cyan-500 py-4 text-xl font-bold text-slate-900 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
            >
              {buying
                ? "Processing..."
                : Number(product.stock) === 0
                ? "Out of Stock"
                : `Buy ${quantity} Item${
                    quantity > 1 ? "s" : ""
                  }`}
            </button>

            {/* Purchase Transaction */}

            {purchaseTxHash && (
              <div className="mt-6 rounded-2xl border border-emerald-700 bg-emerald-950/30 p-5">

                <div className="flex items-center justify-between gap-4">

                  <div>
                    <p className="font-bold text-emerald-400">
                      ✓ Purchase Confirmed
                    </p>

                    <p className="mt-1 text-sm text-slate-400">
                      Your purchase was successfully recorded
                      on the Sepolia blockchain.
                    </p>
                  </div>

                </div>

                <div className="mt-4 rounded-xl bg-slate-950 p-4">

                  <p className="text-sm text-slate-400">
                    Transaction Hash
                  </p>

                  <p className="mt-2 break-all font-mono text-sm text-cyan-400">
                    {purchaseTxHash}
                  </p>

                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row">

                  <a
                    href={`https://sepolia.etherscan.io/tx/${purchaseTxHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 rounded-xl bg-cyan-500 px-4 py-3 text-center font-bold text-slate-900 transition hover:bg-cyan-400"
                  >
                    View on Etherscan ↗
                  </a>

                  <button
                    onClick={copyTransactionHash}
                    className="flex-1 rounded-xl bg-slate-800 px-4 py-3 font-bold transition hover:bg-slate-700"
                  >
                    Copy Hash
                  </button>

                </div>

              </div>
            )}

          </div>

        </div>

      </div>

    </section>
  );
}