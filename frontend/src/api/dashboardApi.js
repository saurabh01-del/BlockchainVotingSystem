import axios from "axios";

const API = axios.create({

    baseURL: "http://localhost:5000/api/dashboard"

});

// =======================================
// Dashboard Statistics
// =======================================

export const getDashboardStats = () => {

    return API.get("/stats");

};