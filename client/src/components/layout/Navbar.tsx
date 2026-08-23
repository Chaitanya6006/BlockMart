import { Link } from "react-router-dom";
import WalletButton from "../wallet/WalletButton";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}

        <Link
          to="/"
          className="text-2xl font-bold text-cyan-400"
        >
          BlockMart
        </Link>

        {/* Navigation */}

        <div className="flex items-center gap-8">

          <Link
            to="/"
            className="text-slate-300 transition hover:text-cyan-400"
          >
            Home
          </Link>

          <Link
            to="/sell"
            className="text-slate-300 transition hover:text-cyan-400"
          >
            Sell
          </Link>

          <Link
            to="/dashboard"
            className="text-slate-300 transition hover:text-cyan-400"
          >
            Dashboard
          </Link>

          <Link
            to="/orders"
            className="text-slate-300 transition hover:text-cyan-400"
          >
            Orders
          </Link>

          <WalletButton />

        </div>
      </div>
    </nav>
  );
}