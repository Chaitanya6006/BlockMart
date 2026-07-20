import { ethers } from "hardhat";

async function main() {
  console.log("Deploying BlockMart...");

  const BlockMart = await ethers.getContractFactory("BlockMart");
  const blockMart = await BlockMart.deploy();

  await blockMart.waitForDeployment();

  const address = await blockMart.getAddress();

  console.log("====================================");
  console.log("BlockMart Deployed Successfully!");
  console.log("Contract Address:", address);
  console.log("====================================");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});