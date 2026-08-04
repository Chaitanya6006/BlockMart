import {
  BrowserProvider,
  Contract,
  parseEther,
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

// =====================
// PRODUCT FUNCTIONS
// =====================

export async function getProduct(id: number) {
  const contract = await getContract();

  return await contract.getProduct(id);
}

export async function getProductCount() {
  const contract = await getContract();

  return Number(await contract.productCount());
}

export async function getAllProducts() {
  const contract = await getContract();

  return await contract.getAllProducts();
}

export async function getSellerProducts(
  address: string
) {
  const contract = await getContract();

  return await contract.getSellerProducts(address);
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
      value: parseEther(price),
    }
  );

  await tx.wait();

  return tx;
}
  
 // =====================
// SELLER MANAGEMENT
// =====================

export async function updateProduct(
  productId: number,
  name: string,
  description: string,
  image: string,
  price: string,
  stock: number
) {
  const contract = await getContract();

  const tx = await contract.updateProduct(
    productId,
    name,
    description,
    image,
    parseEther(price),
    stock
  );

  await tx.wait();

  return tx;
}

export async function toggleProductStatus(
  productId: number
) {
  const contract = await getContract();

  const tx = await contract.toggleProductStatus(
    productId
  );

  await tx.wait();

  return tx;
}

export async function increaseStock(
  productId: number,
  quantity: number
) {
  const contract = await getContract();

  const tx = await contract.increaseStock(
    productId,
    quantity
  );

  await tx.wait();

  return tx;
}
// =====================
// ORDER FUNCTIONS
// =====================

export async function getOrder(
  orderId: number
) {
  const contract = await getContract();

  return await contract.getOrder(orderId);
}

export async function getBuyerOrders(
  address: string
) {
  const contract = await getContract();

  return await contract.getBuyerOrders(address);
}

export async function getSellerOrders(
  address: string
) {
  const contract = await getContract();

  return await contract.getSellerOrders(address);
}

export async function markShipped(
  orderId: number
) {
  const contract = await getContract();

  const tx = await contract.markShipped(
    orderId
  );

  await tx.wait();

  return tx;
}

export async function confirmDelivery(
  orderId: number
) {
  const contract = await getContract();

  const tx =
    await contract.confirmDelivery(orderId);

  await tx.wait();

  return tx;
}

// =====================
// WALLET
// =====================

export async function getWalletAddress() {
  if (!window.ethereum) {
    throw new Error("MetaMask not found");
  }

  const provider = new BrowserProvider(
    window.ethereum
  );

  const signer = await provider.getSigner();

  return await signer.getAddress();
}