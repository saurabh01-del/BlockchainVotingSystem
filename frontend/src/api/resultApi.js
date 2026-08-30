import axios from "axios";

const API = axios.create({

    baseURL: "http://localhost:5000/api/result"

});

// ======================================
// Get Election Result
// ======================================

export const getElectionResult = (electionId) => {

    return API.get(`/${electionId}`);

};