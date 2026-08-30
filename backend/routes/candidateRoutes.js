const express = require("express");

const router = express.Router();

const {

    addCandidate,

    getCandidates,

    getCandidatesByElection,

    deleteCandidate

} = require("../controllers/candidateController");

// ===============================
// Add Candidate
// ===============================

router.post("/add", addCandidate);

// ===============================
// Get All Candidates
// ===============================

router.get("/all", getCandidates);

// ===============================
// Get Candidates Of One Election
// ===============================

router.get("/election/:id", getCandidatesByElection);

// ===============================
// Delete Candidate
// ===============================

router.delete("/delete/:id", deleteCandidate);

module.exports = router;