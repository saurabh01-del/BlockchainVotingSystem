const jwt = require("jsonwebtoken");
const csv = require("csv-parser");
const fs = require("fs");
const sendOTPEmail = require("../utils/mailer");
const { supabase, formatStudent } = require("../database/db");

// ==========================
// Verify Enrollment
// ==========================
const verifyEnrollment = async (req, res) => {
    try {
        const { enrollment } = req.body;

        if (!enrollment) {
            return res.status(400).json({
                success: false,
                message: "Enrollment Number is required."
            });
        }

        const { data: student, error } = await supabase
            .from("students")
            .select("*")
            .eq("enrollment", enrollment.trim().toUpperCase())
            .maybeSingle();

        if (error) throw error;

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        const formatted = formatStudent(student);

        res.json({
            success: true,
            student: {
                _id: formatted._id,
                name: formatted.name,
                enrollment: formatted.enrollment,
                phone: formatted.phone,
                course: formatted.course,
                year: formatted.year
            }
        });

    } catch (error) {
        console.error("verifyEnrollment error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================
// Send OTP
// ==========================
const sendOTP = async (req, res) => {
    try {
        const { enrollment } = req.body;

        if (!enrollment) {
            return res.status(400).json({
                success: false,
                message: "Enrollment Number is required."
            });
        }

        const { data: student, error } = await supabase
            .from("students")
            .select("*")
            .eq("enrollment", enrollment.trim().toUpperCase())
            .maybeSingle();

        if (error) throw error;

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        // Generate Random OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Expire after 5 Minutes
        const otpExpiry = new Date(Date.now() + 5 * 60 * 1000).toISOString();

        const { error: updateError } = await supabase
            .from("students")
            .update({
                otp: otp,
                otp_expiry: otpExpiry
            })
            .eq("id", student.id);

        if (updateError) throw updateError;

        // Send OTP Email
        await sendOTPEmail(
            student.email,
            student.name,
            otp
        );

        console.log("\n========================================");
        console.log("OTP EMAIL SENT");
        console.log("Student :", student.name);
        console.log("Email :", student.email);
        console.log("OTP :", otp);
        console.log("========================================\n");

        res.json({
            success: true,
            message: "OTP sent to your registered email."
        });

    } catch (error) {
        console.error("sendOTP error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================
// Verify OTP
// ==========================
const verifyOTP = async (req, res) => {
    try {
        const { enrollment, otp } = req.body;

        const { data: student, error } = await supabase
            .from("students")
            .select("*")
            .eq("enrollment", enrollment ? enrollment.trim().toUpperCase() : "")
            .maybeSingle();

        if (error) throw error;

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        if (!student.otp) {
            return res.status(400).json({
                success: false,
                message: "Please generate OTP first."
            });
        }

        if (student.otp !== otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        if (new Date(student.otp_expiry) < new Date()) {
            return res.status(400).json({
                success: false,
                message: "OTP Expired"
            });
        }

        const { data: updatedStudent, error: updateError } = await supabase
            .from("students")
            .update({
                otp: "",
                otp_expiry: null
            })
            .eq("id", student.id)
            .select()
            .single();

        if (updateError) throw updateError;

        const token = jwt.sign(
            {
                id: student.id,
                enrollment: student.enrollment
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            success: true,
            message: "Login Successful",
            token,
            student: formatStudent(updatedStudent)
        });

    } catch (error) {
        console.error("verifyOTP error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================
// Upload Students CSV
// ==========================
const uploadStudents = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "CSV file is required."
            });
        }

        const students = [];

        fs.createReadStream(req.file.path)
            .pipe(
                csv({
                    mapHeaders: ({ header }) =>
                        header.trim().replace(/^\uFEFF/, "")
                })
            )
            .on("data", (row) => {
                const student = {
                    name: row.Name?.trim() || "",
                    enrollment: row.Enrollment?.trim().toUpperCase() || "",
                    phone: row.Phone?.trim() || "",
                    email: row.Email?.trim().toLowerCase() || "",
                    course: row.Course?.trim() || "",
                    year: Number(row.Year) || 1,
                    has_voted: false,
                    wallet_address: "",
                    did: "",
                    otp: "",
                    otp_expiry: null
                };

                if (student.name && student.enrollment) {
                    students.push(student);
                }
            })
            .on("end", async () => {
                try {
                    let added = 0;
                    for (const student of students) {
                        const { data: exists } = await supabase
                            .from("students")
                            .select("id")
                            .eq("enrollment", student.enrollment)
                            .maybeSingle();

                        if (!exists) {
                            const { error: insErr } = await supabase
                                .from("students")
                                .insert([student]);
                            if (!insErr) added++;
                        }
                    }

                    if (fs.existsSync(req.file.path)) {
                        fs.unlinkSync(req.file.path);
                    }

                    res.json({
                        success: true,
                        message: `${added} Students Uploaded Successfully`
                    });

                } catch (err) {
                    if (fs.existsSync(req.file.path)) {
                        fs.unlinkSync(req.file.path);
                    }
                    res.status(500).json({
                        success: false,
                        message: err.message
                    });
                }
            });

    } catch (error) {
        console.error("uploadStudents error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================
// Get All Students
// ==========================
const getStudents = async (req, res) => {
    try {
        const { data: students, error } = await supabase
            .from("students")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        res.json({
            success: true,
            students: (students || []).map(formatStudent)
        });

    } catch (error) {
        console.error("getStudents error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================
// Delete Student
// ==========================
const deleteStudent = async (req, res) => {
    try {
        const { error } = await supabase
            .from("students")
            .delete()
            .eq("id", req.params.id);

        if (error) throw error;

        res.json({
            success: true,
            message: "Student Deleted Successfully"
        });

    } catch (error) {
        console.error("deleteStudent error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    verifyEnrollment,
    sendOTP,
    verifyOTP,
    uploadStudents,
    getStudents,
    deleteStudent
};