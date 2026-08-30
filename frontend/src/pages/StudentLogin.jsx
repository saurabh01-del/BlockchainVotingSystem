import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/Login.css";

import {

    verifyEnrollment,

    sendOTP,

    verifyOTP

} from "../api/studentApi";

function StudentLogin() {

    const navigate = useNavigate();

    const [enrollment, setEnrollment] = useState("");

    const [otp, setOtp] = useState("");

    const [showOTP, setShowOTP] = useState(false);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    // ==========================
    // Generate OTP
    // ==========================

    const handleSendOTP = async () => {

        try {

            setLoading(true);

            setError("");

            const value = enrollment.trim().toUpperCase();

            if (!value) {

                setError("Enrollment Number is required.");

                setLoading(false);

                return;

            }

            // Check Student

            await verifyEnrollment(value);

            // Generate OTP

            const response = await sendOTP(value);

            alert(response.data.message);

            alert("Check Backend Terminal for OTP");

            setShowOTP(true);

        }

        catch (err) {

            console.log(err);

            setError(

                err.response?.data?.message ||

                "Something went wrong."

            );

        }

        finally {

            setLoading(false);

        }

    };

    // ==========================
    // Verify OTP
    // ==========================

    const handleVerifyOTP = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await verifyOTP(

                enrollment,

                otp

            );

            localStorage.setItem(

                "token",

                response.data.token

            );

            localStorage.setItem(

                "student",

                JSON.stringify(

                    response.data.student

                )

            );

            alert("Login Successful");

            navigate("/student/dashboard");

        }

        catch (err) {

            console.log(err);

            setError(

                err.response?.data?.message ||

                "Invalid OTP"

            );

        }

        finally {

            setLoading(false);

        }

    };    return (

        <div className="login-container">

            <div className="login-card">

                <h1>Student Login</h1>

                <p>

                    Blockchain Voting System

                </p>

                {

                    !showOTP ?

                    <>

                        <input

                            type="text"

                            placeholder="Enter Enrollment Number"

                            value={enrollment}

                            onChange={(e)=>

                                setEnrollment(

                                    e.target.value.toUpperCase()

                                )

                            }

                        />

                        <button

                            onClick={handleSendOTP}

                            disabled={loading}

                        >

                            {

                                loading ?

                                "Generating OTP..."

                                :

                                "Generate OTP"

                            }

                        </button>

                    </>

                    :

                    <>

                        <input

                            type="text"

                            placeholder="Enter OTP"

                            value={otp}

                            onChange={(e)=>

                                setOtp(e.target.value)

                            }

                        />

                        <button

                            onClick={handleVerifyOTP}

                            disabled={loading}

                        >

                            {

                                loading ?

                                "Verifying..."

                                :

                                "Verify OTP"

                            }

                        </button>

                    </>

                }

                {

                    error &&

                    <p

                        style={{

                            color: "red",

                            marginTop: "15px",

                            fontWeight: "bold"

                        }}

                    >

                        {error}

                    </p>

                }

            </div>

        </div>

    );

}

export default StudentLogin;