const csv = require("csv-parser");
const fs = require("fs");
const { supabase } = require("../database/db");

const uploadStudents = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No CSV file uploaded."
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
                    name: row.Name ? row.Name.trim() : "",
                    enrollment: row.Enrollment ? row.Enrollment.trim().toUpperCase() : "",
                    phone: row.Phone ? row.Phone.trim() : "",
                    email: row.Email ? row.Email.trim().toLowerCase() : "",
                    course: row.Course ? row.Course.trim() : "",
                    year: row.Year ? Number(row.Year) : 1,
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
                    let skipped = 0;

                    for (const student of students) {
                        const { data: exists, error: checkError } = await supabase
                            .from("students")
                            .select("id")
                            .eq("enrollment", student.enrollment)
                            .maybeSingle();

                        if (checkError) throw checkError;

                        if (exists) {
                            skipped++;
                            continue;
                        }

                        const { error: insertError } = await supabase
                            .from("students")
                            .insert([student]);

                        if (insertError) {
                            console.error("Insert error for student:", student.enrollment, insertError);
                            skipped++;
                        } else {
                            added++;
                        }
                    }

                    if (fs.existsSync(req.file.path)) {
                        fs.unlinkSync(req.file.path);
                    }

                    res.status(200).json({
                        success: true,
                        message: `Upload Completed. Added: ${added}, Skipped: ${skipped} duplicate students.`,
                        total: students.length,
                        inserted: added,
                        duplicate: skipped
                    });

                } catch (err) {
                    console.error("CSV Processing Error:", err);
                    if (fs.existsSync(req.file.path)) {
                        fs.unlinkSync(req.file.path);
                    }
                    res.status(500).json({
                        success: false,
                        message: err.message
                    });
                }
            })
            .on("error", (err) => {
                console.error("CSV Stream Error:", err);
                if (fs.existsSync(req.file.path)) {
                    fs.unlinkSync(req.file.path);
                }
                res.status(500).json({
                    success: false,
                    message: err.message
                });
            });

    } catch (error) {
        console.error("Upload Students Controller Error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    uploadStudents
};