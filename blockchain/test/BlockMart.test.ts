import { expect } from "chai";
import { ethers } from "hardhat";

describe("BlockMart", function () {

  async function deployContract() {
    const BlockMart = await ethers.getContractFactory("BlockMart");
    const blockMart = await BlockMart.deploy();

    await blockMart.waitForDeployment();

    return blockMart;
  }

  it("Should deploy successfully", async function () {

    const blockMart = await deployContract();

    expect(await blockMart.productCount()).to.equal(0n);
    expect(await blockMart.orderCount()).to.equal(0n);

  });

  it("Should list a product successfully", async function () {

    const blockMart = await deployContract();

    await blockMart.listProduct(
      ethers.parseEther("1"),
      10
    );

    expect(await blockMart.productCount()).to.equal(1n);

    const product = await blockMart.products(1);

    expect(product.id).to.equal(1n);
    expect(product.price).to.equal(
      ethers.parseEther("1")
    );
    expect(product.stock).to.equal(10n);
    expect(product.isActive).to.equal(true);

  });

  it("Should reject zero price", async function () {

    const blockMart = await deployContract();

    await expect(

      blockMart.listProduct(
        0,
        10
      )

    ).to.be.revertedWith(
      "Price must be greater than zero"
    );

  });

  it("Should reject zero stock", async function () {

    const blockMart = await deployContract();

    await expect(

      blockMart.listProduct(
        ethers.parseEther("1"),
        0
      )

    ).to.be.revertedWith(
      "Stock must be greater than zero"
    );

  });

});