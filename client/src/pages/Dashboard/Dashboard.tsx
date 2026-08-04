import { useState } from "react";

import DashboardCard from "../../components/dashboard/DashboardCard";
import SellerProductCard from "../../components/dashboard/SellerProductCard";
import EditProductModal from "../../components/dashboard/EditProductModal";

import useDashboard from "../../hooks/useDashboard";
import { toggleProductStatus } from "../../services/blockchain";

export default function Dashboard() {
  const {
    loading,
    products,
    totalProducts,
    totalOrders,
    pendingOrders,
    revenue,
  } = useDashboard();

  const [selectedProduct, setSelectedProduct] =
    useState<any>(null);

  const [editOpen, setEditOpen] =
    useState(false);

  function handleEdit(id: number) {
    const product = products.find(
      (p) => Number(p.id) === id
    );

    if (!product) return;

    setSelectedProduct(product);

    setEditOpen(true);
  }

  async function handleDisable(id: number) {
  try {
    await toggleProductStatus(id);

    window.location.reload();
  } catch (error) {
    console.error(error);

    alert("Transaction failed.");
  }
}

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <h1 className="text-3xl font-bold">
          Loading Dashboard...
        </h1>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 px-6 py-10 text-white">

      <div className="mx-auto max-w-7xl">

        <h1 className="mb-10 text-4xl font-bold">
          Seller Dashboard
        </h1>

        {/* Stats */}

        <div className="mb-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <DashboardCard
            title="Products"
            value={totalProducts}
          />

          <DashboardCard
            title="Orders"
            value={totalOrders}
          />

          <DashboardCard
            title="Revenue"
            value={`${revenue.toFixed(4)} ETH`}
          />

          <DashboardCard
            title="Pending Orders"
            value={pendingOrders}
          />

        </div>

        {/* Products */}

        <div className="mb-8 flex items-center justify-between">

          <h2 className="text-3xl font-bold">
            My Products
          </h2>

          <span className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-900">
            {products.length} Products
          </span>

        </div>

        {products.length === 0 ? (

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-12 text-center">

            <h2 className="text-3xl font-bold">
              No Products
            </h2>

            <p className="mt-3 text-slate-400">
              Start selling your first product.
            </p>

          </div>

        ) : (

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {products.map((product) => (
              <SellerProductCard
                key={Number(product.id)}
                product={product}
                onEdit={handleEdit}
                onDisable={handleDisable}
              />
            ))}

          </div>

        )}

      </div>

      <EditProductModal
        open={editOpen}
        product={selectedProduct}
        onClose={() => setEditOpen(false)}
        onUpdated={async () => {
          window.location.reload();
        }}
      />

    </section>
  );
}