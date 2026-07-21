import { useState } from "react";
import { connectWallet } from "../../services/wallet";

export default function WalletButton() {
  const [wallet, setWallet] = useState("");

  async function handleConnect() {
    const result = await connectWallet();

    if (result) {
      setWallet(result.address);
    }
  }

  return (
    <button
      onClick={handleConnect}
      className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-900 hover:bg-cyan-400 transition"
    >
      {wallet
        ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}`
        : "Connect Wallet"}
    </button>
  );
}