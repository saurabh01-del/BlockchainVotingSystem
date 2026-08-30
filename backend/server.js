require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { supabase } = require("./database/db");

// ======================================
// Scheduler
// ======================================
const checkElectionStatus = require("./utils/electionScheduler");

// ======================================
// Routes
// ======================================
const adminRoutes = require("./routes/adminRoutes");
const studentRoutes = require("./routes/studentRoutes");
const candidateRoutes = require("./routes/candidateRoutes");
const electionRoutes = require("./routes/electionRoutes");
const voteRoutes = require("./routes/voteRoutes");
const resultRoutes = require("./routes/resultRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const blockchainRoutes = require("./routes/blockchainRoutes");

// ======================================
// Express App
// ======================================
const app = express();

// ======================================
// Middleware
// ======================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================================
// DB Check Middleware
// ======================================
app.use("/api", (req, res, next) => {
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_KEY) {
        return res.status(503).json({
            success: false,
            message: "Database credentials not configured in backend .env file."
        });
    }
    next();
});

// ======================================
// API Routes
// ======================================
app.use("/api/admin", adminRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/candidate", candidateRoutes);
app.use("/api/election", electionRoutes);
app.use("/api/vote", voteRoutes);
app.use("/api/result", resultRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/blockchain", blockchainRoutes);

// ======================================
// Home Route
// ======================================
app.get("/", (req, res) => {
    res.send("Blockchain Voting System Backend Running with Supabase (PostgreSQL)");
});

// ======================================
// Initial Health Check & Scheduler
// ======================================
async function startApp() {
    console.log("⚡ Connecting to Supabase at:", process.env.SUPABASE_URL);

    try {
        const { error } = await supabase.from("elections").select("id").limit(1);
        if (error) {
            console.log("⚠️ Supabase Connected, but table query returned notice/error:");
            console.log("   " + error.message);
            console.log("   👉 Make sure you have executed 'database/schema.sql' in your Supabase SQL Editor!");
        } else {
            console.log("✅ Supabase Database Connected and Tables Accessible.");
        }
    } catch (e) {
        console.error("⚠️ Supabase Connection test error:", e.message);
    }

    // Auto Close Expired Elections
    checkElectionStatus();
    setInterval(() => {
        checkElectionStatus();
    }, 60000);

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`🚀 Server Running on Port ${PORT}`);
    });
}

startApp();