import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/vote",
});

// ===========================
// Cast Vote
// ===========================

export const castVote = (data) => {
    return API.post("/cast", data);
};

// ===========================
// Check Vote Status
// ===========================

export const checkVoteStatus = (studentId, electionId) => {
    return API.get(`/status/${studentId}/${electionId}`);
};