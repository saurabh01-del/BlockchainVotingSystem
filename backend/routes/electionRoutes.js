const express = require("express");

const router = express.Router();

const {

createElection,
getAllElections,
getActiveElection,
startElection,
stopElection,
deleteElection

} = require("../controllers/electionController");

router.post("/create", createElection);

router.get("/all", getAllElections);

router.get("/active", getActiveElection);

router.put("/start/:id", startElection);

router.put("/stop/:id", stopElection);

router.delete("/delete/:id", deleteElection);

module.exports = router;