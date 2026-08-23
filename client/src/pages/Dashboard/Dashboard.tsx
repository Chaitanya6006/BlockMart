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
    completedOrders,
    revenue,
    refresh,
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

      await refresh();
    } catch (error) {
      console.error(error);

      alert("Transaction failed.");
    }
  }

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <h1 className="text-3xl font-bold">
          Loading Dashboard...
        </h1>
      </section>
    );
  }

  // =========================
  // SELLER ACCESS CHECK
  // =========================

  if (totalProducts === 0) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">

        <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center shadow-xl">

          <div className="mb-6 text-6xl">
            🔒
          </div>

          <h1 className="text-3xl font-bold">
            Seller Dashboard
          </h1>

          <p className="mt-4 text-lg text-slate-400">
            You don't have any products yet.
          </p>

          <p className="mt-2 text-slate-500">
            List your first product to start using the
            Seller Dashboard.
          </p>

          <a
            href="/sell"
            className="mt-8 inline-block rounded-xl bg-cyan-500 px-8 py-3 font-bold text-slate-900 transition hover:bg-cyan-400"
          >
            List a Product
          </a>

        </div>

      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 px-6 py-10 text-white">

      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h1 className="text-4xl font-bold">
              Seller Dashboard
            </h1>

            <p className="mt-2 text-slate-400">
              Manage your products and track your orders.
            </p>

          </div>

          <button
            onClick={async () => {
              await refresh();
            }}
            className="w-fit rounded-xl bg-slate-800 px-5 py-3 font-semibold transition hover:bg-slate-700"
          >
            Refresh
          </button>

        </div>

        {/* Stats */}

        <div className="mb-10 grid gap-6 md:grid-cols-2 xl:grid-cols-5">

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

          <DashboardCard
            title="Completed"
            value={completedOrders}
          />

        </div>

        {/* Products Header */}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <h2 className="text-3xl font-bold">
            My Products
          </h2>

          <span className="w-fit rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-900">
            {products.length} Products
          </span>

        </div>

        {/* Products */}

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

      {/* Edit Product Modal */}

      <EditProductModal
        open={editOpen}
        product={selectedProduct}
        onClose={() => setEditOpen(false)}
        onUpdated={async () => {
          setEditOpen(false);
          await refresh();
        }}
      />

    </section>
  );
}