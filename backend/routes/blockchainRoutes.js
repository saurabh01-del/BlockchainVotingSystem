const express = require("express");

const router = express.Router();

const {

    getBlockchainStatus

} = require("../controllers/blockchainController");

router.get("/status", getBlockchainStatus);

module.exports = router;