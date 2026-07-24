import {
  BrowserProvider,
  Contract,
  parseEther
} from "ethers";

import { BLOCKMART_ABI } from "../abi/BlockMart";
import { CONTRACT_ADDRESS } from "../config/contract";

export async function getContract() {
  if (!window.ethereum) {
    throw new Error("MetaMask not found");
  }

  const provider = new BrowserProvider(window.ethereum);

  const signer = await provider.getSigner();

  return new Contract(
    CONTRACT_ADDRESS,
    BLOCKMART_ABI,
    signer
  );
}

export async function getProduct(id: number) {
  const contract = await getContract();

  return await contract.getProduct(id);
}
export async function getProductCount() {
  const contract = await getContract();

  return Number(await contract.productCount());
}

export async function buyProduct(
  productId: number,
  quantity: number,
  price: string
) {
  const contract = await getContract();

  const tx = await contract.buyProduct(
    productId,
    quantity,
    {
      value: parseEther(price)
    }
  );

  await tx.wait();

  return tx;
}