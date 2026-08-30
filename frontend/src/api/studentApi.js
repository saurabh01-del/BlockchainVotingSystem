import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/student"
});

// ==============================
// Verify Enrollment
// ==============================

export const verifyEnrollment = async (enrollment) => {

    return await API.post("/verify-enrollment", {

        enrollment

    });

};

// ==============================
// Send OTP
// ==============================

export const sendOTP = async (enrollment) => {

    return await API.post("/send-otp", {

        enrollment

    });

};

// ==============================
// Verify OTP
// ==============================

export const verifyOTP = async (enrollment, otp) => {

    return await API.post("/verify-otp", {

        enrollment,

        otp

    });

};

// ==============================
// Get All Students
// ==============================

export const getStudents = async () => {

    return await API.get("/all");

};

// ==============================
// Delete Student
// ==============================

export const deleteStudent = async (id) => {

    return await API.delete(`/delete/${id}`);

};
// ==============================
// Upload Students CSV
// ==============================

export const uploadStudents = async (formData) => {

    return await API.post(

        "/upload",

        formData,

        {

            headers: {

                "Content-Type": "multipart/form-data"

            }

        }

    );

};