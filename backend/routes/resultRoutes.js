const express = require("express");

const router = express.Router();

const {
    getElectionResult
} = require("../controllers/resultController");

// ==========================================
// GET RESULT BY ELECTION ID
// ==========================================

router.get("/:electionId", getElectionResult);

module.exports = router;