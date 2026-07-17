# BlockMart - Software Requirement Specification (SRS)

## Project Overview

BlockMart is a decentralized peer-to-peer marketplace where buyers and sellers can trade products securely using Ethereum smart contracts. Payments are locked in an escrow smart contract until the buyer confirms delivery.

---

## Project Objective

To eliminate the need for a trusted third party during online buying and selling by using blockchain technology.

---

## User Roles

### Buyer

- Connect Wallet
- Browse Products
- Purchase Products
- Confirm Delivery
- Raise Dispute
- View Orders

### Seller

- Connect Wallet
- List Products
- Upload Product Images
- Manage Listings
- Mark Orders as Shipped

---

## Core Features

- Wallet Authentication
- Product Listing
- Escrow Payment
- Delivery Confirmation
- Refund System
- Order Tracking
- IPFS Image Storage

---

## Technology Stack

Frontend:

- React
- Tailwind CSS
- Ethers.js

Backend:

- Node.js
- Express.js
- MongoDB

Blockchain:

- Solidity
- Hardhat
- OpenZeppelin

Storage:

- IPFS (Pinata)

Deployment:

- Vercel
- Render
- Sepolia Testnet
