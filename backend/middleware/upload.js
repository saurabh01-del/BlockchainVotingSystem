const multer = require("multer");
const path = require("path");

// Storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {
        cb(
            null,
            Date.now() + path.extname(file.originalname)
        );
    }
});

// Allow only CSV files
const fileFilter = (req, file, cb) => {

    if (file.mimetype === "text/csv") {
        cb(null, true);
    } else {
        cb(new Error("Only CSV files are allowed"), false);
    }

};

const upload = multer({
    storage,
    fileFilter
});

module.exports = upload;