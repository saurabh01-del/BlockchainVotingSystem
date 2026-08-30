const votingContract = require("./blockchain/blockchain");

async function test() {
  try {
    console.log("Connected to contract!");

    const count = await votingContract.candidateCount();

    console.log("Candidate Count:", count.toString());
  } catch (err) {
    console.error(err);
  }
}

test();