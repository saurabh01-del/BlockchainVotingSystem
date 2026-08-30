const jwt = require("jsonwebtoken");
const { supabase, formatStudent } = require("../database/db");

const auth = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token missing"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const { data: student, error } = await supabase
            .from("students")
            .select("*")
            .eq("id", decoded.id)
            .maybeSingle();

        if (error || !student) {
            return res.status(401).json({
                success: false,
                message: "Student not found"
            });
        }

        req.student = formatStudent(student);

        next();

    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });
    }
};

module.exports = auth;