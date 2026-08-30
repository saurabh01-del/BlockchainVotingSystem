const express = require("express");
const router = express.Router();

const multer = require("multer");

const {
    uploadStudents
} = require("../controllers/adminController");

const {
    loginAdmin
} = require("../controllers/adminAuthController");

const upload = multer({
    dest: "uploads/"
});

// Upload Students CSV
router.post("/upload", upload.single("file"), uploadStudents);

// Admin Login
router.post("/login", loginAdmin);

module.exports = router;