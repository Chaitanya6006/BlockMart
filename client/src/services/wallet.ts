import { BrowserProvider } from "ethers";

export async function connectWallet() {
  if (!window.ethereum) {
    alert("Please install MetaMask.");
    return null;
  }

  try {
    const provider = new BrowserProvider(window.ethereum);

    await provider.send("eth_requestAccounts", []);

    const signer = await provider.getSigner();

    const address = await signer.getAddress();

    return {
      provider,
      signer,
      address,
    };
  } catch (err) {
    console.error(err);
    return null;
  }
}