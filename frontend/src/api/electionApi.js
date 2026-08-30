import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/election"
});

// ===========================
// Create Election
// ===========================

export const createElection = (data) => {
    return API.post("/create", data);
};

// ===========================
// Get All Elections
// ===========================

export const getAllElections = () => {
    return API.get("/all");
};

// ===========================
// Get Active Election
// ===========================

export const getActiveElection = () => {
    return API.get("/active");
};

// ===========================
// Start Election
// ===========================

export const startElection = (id) => {
    return API.put(`/start/${id}`);
};

// ===========================
// Stop Election
// ===========================

export const stopElection = (id) => {
    return API.put(`/stop/${id}`);
};

// ===========================
// Delete Election
// ===========================

export const deleteElection = (id) => {
    return API.delete(`/delete/${id}`);
};