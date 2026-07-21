import { useState } from "react";
import { ethers } from "ethers";
import { getContract } from "../../services/blockchain";

export default function Sell() {
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!price || !stock) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      const contract = await getContract();

      const tx = await contract.listProduct(
        ethers.parseEther(price),
        Number(stock)
      );

      await tx.wait();

      alert("Product listed successfully!");

      setPrice("");
      setStock("");

    } catch (error) {
      console.error(error);
      alert("Transaction failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-xl px-6 py-16">

      <h1 className="mb-8 text-center text-4xl font-bold text-white">
        Sell Product
      </h1>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-800 bg-slate-900 p-8"
      >

        <label className="mb-2 block text-slate-300">
          Price (ETH)
        </label>

        <input
          type="number"
          step="0.001"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="0.01"
          className="mb-6 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-cyan-500"
        />

        <label className="mb-2 block text-slate-300">
          Stock
        </label>

        <input
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          placeholder="10"
          className="mb-8 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-cyan-500"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-cyan-500 py-3 font-semibold text-slate-900 transition hover:bg-cyan-400 disabled:opacity-50"
        >
          {loading ? "Listing..." : "List Product"}
        </button>

      </form>

    </div>
  );
}