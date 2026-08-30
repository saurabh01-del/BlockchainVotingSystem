const express = require("express");

const router = express.Router();

const {

    castVote,

    checkVoteStatus

} = require("../controllers/voteController");

// ===========================
// Cast Vote
// ===========================

router.post("/cast", castVote);

// ===========================
// Check Vote Status
// ===========================

router.get(

    "/status/:studentId/:electionId",

    checkVoteStatus

);

module.exports = router;