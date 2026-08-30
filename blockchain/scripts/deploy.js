const hre = require("hardhat");

async function main() {
  const Voting = await hre.ethers.getContractFactory("Voting");

  console.log("Deploying Voting Contract...");

  const voting = await Voting.deploy();

  await voting.waitForDeployment();

  console.log("====================================");
  console.log("Voting Contract Deployed Successfully!");
  console.log("Contract Address:", await voting.getAddress());
  console.log("====================================");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});