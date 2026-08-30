import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

import {
    FaCloudUploadAlt,
    FaFileCsv,
    FaUsers,
    FaCheckCircle,
    FaExclamationTriangle,
    FaHistory,
    FaFileImport
} from "react-icons/fa";

import "../styles/StudentManagement.css";

function StudentManagement() {

    const [file, setFile] = useState(null);

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const [stats, setStats] = useState({

        uploaded: 0,

        success: 0,

        duplicate: 0

    });

    const [history, setHistory] = useState([]);

    const uploadCSV = async () => {

        if (!file) {

            alert("Please select a CSV file.");

            return;

        }

        const formData = new FormData();

        formData.append("file", file);

        try {

            setLoading(true);

            const res = await axios.post(

                "http://localhost:5000/api/admin/upload",

                formData,

                {

                    headers: {

                        "Content-Type":"multipart/form-data"

                    }

                }

            );

            setMessage(res.data.message);

            setStats({

                uploaded: res.data.total || 0,

                success: res.data.inserted || 0,

                duplicate: res.data.duplicate || 0

            });

            setHistory(prev => [

                {

                    file:file.name,

                    date:new Date().toLocaleString(),

                    total:res.data.total || 0

                },

                ...prev

            ]);

            alert(res.data.message);

            setFile(null);

        }

        catch(err){

            console.log(err);

            alert(

                err.response?.data?.message ||

                "Upload Failed"

            );

        }

        finally{

            setLoading(false);

        }

    };    return (

        <div className="student-page">

            {/* ================= HEADER ================= */}

            <motion.div

                className="student-header"

                initial={{ opacity:0, y:-30 }}

                animate={{ opacity:1, y:0 }}

                transition={{ duration:.5 }}

            >

                <h1>

                    <FaFileImport />

                    Student Management

                </h1>

                <p>

                    Upload voter data using CSV and manage student records.

                </p>

            </motion.div>

            {/* ================= MAIN GRID ================= */}

            <div className="student-grid">

                {/* ================= LEFT PANEL ================= */}

                <motion.div

                    className="upload-card glass-card"

                    initial={{ opacity:0, x:-50 }}

                    animate={{ opacity:1, x:0 }}

                    transition={{ duration:.5 }}

                >

                    <div className="upload-icon">

                        <FaCloudUploadAlt />

                    </div>

                    <h2>

                        Upload CSV

                    </h2>

                    <p>

                        Import student voter records securely.

                    </p>

                    <label className="upload-box">

                        <input

                            type="file"

                            accept=".csv"

                            onChange={(e)=>setFile(e.target.files[0])}

                        />

                        <span>

                            {

                                file ?

                                file.name

                                :

                                "Choose CSV File"

                            }

                        </span>

                    </label>

                    {

                        file &&

                        (

                            <div className="selected-file">

                                <FaFileCsv />

                                <span>

                                    {file.name}

                                </span>

                            </div>

                        )

                    }

                    <button

                        className="upload-btn"

                        onClick={uploadCSV}

                        disabled={loading}

                    >

                        {

                            loading ?

                            "Uploading..."

                            :

                            "Upload CSV"

                        }

                    </button>

                    {

                        message &&

                        (

                            <div className="upload-message">

                                {message}

                            </div>

                        )

                    }

                </motion.div>                {/* ================= RIGHT PANEL ================= */}

                <motion.div

                    className="right-panel"

                    initial={{ opacity:0, x:50 }}

                    animate={{ opacity:1, x:0 }}

                    transition={{ duration:.5 }}

                >

                    {/* ================= STATISTICS ================= */}

                    <div className="stats-grid">

                        <div className="glass-card stat-card">

                            <FaUsers className="stat-icon blue"/>

                            <h2>

                                {stats.uploaded}

                            </h2>

                            <p>

                                Total Records

                            </p>

                        </div>

                        <div className="glass-card stat-card">

                            <FaCheckCircle className="stat-icon green"/>

                            <h2>

                                {stats.success}

                            </h2>

                            <p>

                                Successfully Uploaded

                            </p>

                        </div>

                        <div className="glass-card stat-card">

                            <FaExclamationTriangle className="stat-icon orange"/>

                            <h2>

                                {stats.duplicate}

                            </h2>

                            <p>

                                Duplicate Records

                            </p>

                        </div>

                    </div>

                    {/* ================= RECENT UPLOADS ================= */}

                    <div className="glass-card history-card">

                        <div className="history-title">

                            <FaHistory/>

                            <h2>

                                Recent Uploads

                            </h2>

                        </div>

                        {

                            history.length===0 ?

                            (

                                <div className="empty-history">

                                    No uploads yet.

                                </div>

                            )

                            :

                            (

                                history.map((item,index)=>(

                                    <div

                                        key={index}

                                        className="history-item"

                                    >

                                        <div>

                                            <strong>

                                                {item.file}

                                            </strong>

                                            <p>

                                                {item.date}

                                            </p>

                                        </div>

                                        <span>

                                            {item.total} Records

                                        </span>

                                    </div>

                                ))

                            )

                        }

                    </div>

                </motion.div>

            </div>        </div>

    );

}

export default StudentManagement;