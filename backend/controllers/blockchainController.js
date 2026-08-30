const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const getBlockchainStatus = async (req, res) => {

    try {

        const blockNumber = await provider.getBlockNumber();

        const feeData = await provider.getFeeData();

        const network = await provider.getNetwork();

        res.json({

            success: true,

            blockchain: {

                status: "Connected",

                network:
    Number(network.chainId) === 31337
        ? "Hardhat Localhost"
        : network.name,

                latestBlock: blockNumber,

                gasPrice: feeData.gasPrice
                    ? ethers.formatUnits(feeData.gasPrice, "gwei")
                    : "0",

                contract: contractAddress

            }

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            success: false,

            message: "Blockchain Not Connected"

        });

    }

};

module.exports = {

    getBlockchainStatus

};