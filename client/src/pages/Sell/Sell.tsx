import { useState } from "react";
import { ethers } from "ethers";
import { getContract } from "../../services/blockchain";
import { uploadImage } from "../../services/upload";

export default function Sell() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleImageUpload(file: File) {
    try {
      setUploading(true);

      const ipfsUrl = await uploadImage(file);

      setImage(ipfsUrl);

      alert("Image uploaded successfully!");

    } catch (error) {
      console.error(error);
      alert("Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!name || !description || !image || !price || !stock) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      const contract = await getContract();

      const tx = await contract.listProduct(
        name,
        description,
        image,
        ethers.parseEther(price),
        Number(stock)
      );

      await tx.wait();

      alert("Product listed successfully!");

      setName("");
      setDescription("");
      setImage("");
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
          Product Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Wireless Mouse"
          className="mb-6 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-cyan-500"
        />

        <label className="mb-2 block text-slate-300">
          Description
        </label>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter product description"
          rows={4}
          className="mb-6 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-cyan-500"
        />

        <label className="mb-2 block text-slate-300">
          Image URL (Optional)
        </label>

        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="https://example.com/image.jpg"
          className="mb-4 w-full rounded-lg border border-slate-700 bg-slate-950 p-3 text-white outline-none focus:border-cyan-500"
        />

        <div className="my-4 text-center text-slate-400 font-semibold">
          OR
        </div>

        <label className="mb-2 block text-slate-300">
          Upload Image
        </label>

        <input
          type="file"
          accept="image/*"
          className="mb-4 block w-full text-white"
          onChange={async (e) => {
            const file = e.target.files?.[0];

            if (!file) return;

            await handleImageUpload(file);
          }}
        />

        {uploading && (
          <div className="mb-4 rounded-lg bg-cyan-900/30 p-3 text-cyan-300">
            Uploading image to IPFS...
          </div>
        )}

        {image && (
          <div className="mb-6">
            <img
              src={image}
              alt="Preview"
              className="h-56 w-full rounded-lg border border-slate-700 object-cover"
            />

            <p className="mt-2 break-all text-xs text-slate-400">
              {image}
            </p>
          </div>
        )}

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
          disabled={loading || uploading}
          className="w-full rounded-lg bg-cyan-500 py-3 font-semibold text-slate-900 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {uploading
            ? "Uploading..."
            : loading
            ? "Listing..."
            : "List Product"}
        </button>

      </form>

    </div>
  );
}