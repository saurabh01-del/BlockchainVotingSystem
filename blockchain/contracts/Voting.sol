// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Voting {

    address public admin;

    struct Candidate {
        uint256 id;
        string name;
        string party;
        uint256 voteCount;
    }

    uint256 public candidateCount;

    mapping(uint256 => Candidate) public candidates;

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    // Add Candidate
    function addCandidate(
        string memory _name,
        string memory _party
    ) public onlyAdmin {

        candidateCount++;

        candidates[candidateCount] = Candidate(
            candidateCount,
            _name,
            _party,
            0
        );
    }

    // Vote
    function vote(uint256 _candidateId) public {

        require(
            _candidateId > 0 &&
            _candidateId <= candidateCount,
            "Invalid candidate"
        );

        candidates[_candidateId].voteCount++;
    }

    // Get Vote Count
    function getVotes(uint256 _candidateId)
        public
        view
        returns(uint256)
    {
        return candidates[_candidateId].voteCount;
    }

    // Get Candidate Details
    function getCandidate(uint256 _candidateId)
        public
        view
        returns (
            uint256,
            string memory,
            string memory,
            uint256
        )
    {
        Candidate memory c = candidates[_candidateId];

        return (
            c.id,
            c.name,
            c.party,
            c.voteCount
        );
    }

    // Get Total Candidate Count
    function getCandidateCount()
        public
        view
        returns (uint256)
    {
        return candidateCount;
    }
}