import { useEffect, useState } from "react";
import { updateProduct } from "../../services/blockchain";
import type { Product } from "../../types/product";

interface Props {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  onUpdated: () => Promise<void>;
}

export default function EditProductModal({
  product,
  open,
  onClose,
  onUpdated,
}: Props) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState(0);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!product) return;

    setName(product.name);
    setDescription(product.description);
    setImage(product.image);
    setPrice((Number(product.price) / 1e18).toString());
    setStock(Number(product.stock));
  }, [product]);

  async function handleSave() {
    if (!product) return;

    try {
      setLoading(true);

      await updateProduct(
        Number(product.id),
        name,
        description,
        image,
        price,
        stock
      );

      alert("Product updated successfully.");

      await onUpdated();

      onClose();

    } catch (err) {
      console.error(err);
      alert("Update failed.");
    } finally {
      setLoading(false);
    }
  }

  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">

      <div className="w-full max-w-xl rounded-2xl bg-slate-900 p-8">

        <h2 className="mb-6 text-3xl font-bold text-white">
          Edit Product
        </h2>

        <div className="space-y-5">

          <input
            className="w-full rounded-lg bg-slate-800 p-3 text-white"
            placeholder="Product Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <textarea
            className="h-32 w-full rounded-lg bg-slate-800 p-3 text-white"
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          />

          <input
            className="w-full rounded-lg bg-slate-800 p-3 text-white"
            placeholder="Image URL"
            value={image}
            onChange={(e) =>
              setImage(e.target.value)
            }
          />

          <input
            type="number"
            className="w-full rounded-lg bg-slate-800 p-3 text-white"
            placeholder="Price (ETH)"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
          />

          <input
            type="number"
            className="w-full rounded-lg bg-slate-800 p-3 text-white"
            placeholder="Stock"
            value={stock}
            onChange={(e) =>
              setStock(Number(e.target.value))
            }
          />

        </div>

        <div className="mt-8 flex gap-4">

          <button
            onClick={onClose}
            className="flex-1 rounded-xl bg-slate-700 py-3"
          >
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={handleSave}
            className="flex-1 rounded-xl bg-cyan-500 py-3 font-bold text-slate-900 hover:bg-cyan-400"
          >
            {loading ? "Updating..." : "Save Changes"}
          </button>

        </div>

      </div>

    </div>
  );
}