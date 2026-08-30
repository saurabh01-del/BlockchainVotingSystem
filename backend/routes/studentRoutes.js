const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {

    verifyEnrollment,

    sendOTP,

    verifyOTP,

    uploadStudents,

    getStudents,

    deleteStudent

} = require("../controllers/studentController");

// ==========================
// Student Login OTP
// ==========================

// Verify Enrollment
router.post("/verify-enrollment", verifyEnrollment);

// Generate OTP
router.post("/send-otp", sendOTP);

// Verify OTP
router.post("/verify-otp", verifyOTP);

// ==========================
// Student Management
// ==========================

// Upload CSV
router.post("/upload", upload.single("file"), uploadStudents);

// Get Students
router.get("/all", getStudents);

// Delete Student
router.delete("/delete/:id", deleteStudent);

module.exports = router;