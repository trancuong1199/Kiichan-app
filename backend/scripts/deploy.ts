import { ethers } from "hardhat";

async function main() {
  console.log("Deploying Counter...");

  const counter = await ethers.deployContract("Counter");
  await counter.waitForDeployment();

  const counterAddress = await counter.getAddress();
  console.log(`Counter deployed to: ${counterAddress}`);

  console.log("Current count:", await counter.getCounter());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
