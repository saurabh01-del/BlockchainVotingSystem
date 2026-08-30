import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/candidate"
});

// ===========================
// Get All Candidates
// ===========================

export const getCandidates = () => {
    return API.get("/all");
};

// ===========================
// Get Candidates By Election
// ===========================

export const getCandidatesByElection = (electionId) => {
    return API.get(`/election/${electionId}`);
};

// ===========================
// Add Candidate
// ===========================

export const addCandidate = (candidate) => {
    return API.post("/add", candidate);
};

// ===========================
// Delete Candidate
// ===========================

export const deleteCandidate = (id) => {
    return API.delete(`/delete/${id}`);
};