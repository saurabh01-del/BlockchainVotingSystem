import { useState } from "react";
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

import "../styles/UploadStudents.css";

import { uploadStudents } from "../api/studentApi";

function UploadStudents() {

    const [file, setFile] = useState(null);

    const [loading, setLoading] = useState(false);

    const [stats, setStats] = useState({

        uploaded: 0,

        inserted: 0,

        duplicate: 0

    });

    const [recentUploads, setRecentUploads] = useState([]);

    const handleFileChange = (e) => {

        if (e.target.files.length > 0) {

            setFile(e.target.files[0]);

        }

    };

    const handleUpload = async () => {

        if (!file) {

            alert("Please choose a CSV file.");

            return;

        }

        try {

            setLoading(true);

            const formData = new FormData();

            formData.append("file", file);

            const res = await uploadStudents(formData);

            if (res.data.success) {

                setStats({

                    uploaded: res.data.total || 0,

                    inserted: res.data.inserted || 0,

                    duplicate: res.data.duplicate || 0

                });

                setRecentUploads(prev => [

                    {

                        name: file.name,

                        date: new Date().toLocaleString(),

                        total: res.data.total || 0

                    },

                    ...prev

                ]);

                alert("Students Uploaded Successfully");

                setFile(null);

            }

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Upload Failed"

            );

        }

        finally {

            setLoading(false);

        }

    };    return (

        <div className="upload-page">

            {/* ================= HEADER ================= */}

            <motion.div

                className="upload-header"

                initial={{ opacity: 0, y: -30 }}

                animate={{ opacity: 1, y: 0 }}

                transition={{ duration: .6 }}

            >

                <h1>

                    <FaFileImport />

                    Upload Students

                </h1>

                <p>

                    Import voter data securely using CSV files.

                </p>

            </motion.div>

            {/* ================= MAIN GRID ================= */}

            <div className="upload-main-grid">

                {/* ================= LEFT ================= */}

                <motion.div

                    className="glass-card upload-card"

                    initial={{ opacity: 0, x: -50 }}

                    animate={{ opacity: 1, x: 0 }}

                    transition={{ duration: .6 }}

                >

                    <div className="upload-icon">

                        <FaCloudUploadAlt />

                    </div>

                    <h2>

                        Upload CSV File

                    </h2>

                    <p>

                        Select a CSV containing student voter information.

                    </p>

                    <label className="upload-box">

                        <input

                            type="file"

                            accept=".csv"

                            onChange={handleFileChange}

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

                        onClick={handleUpload}

                        disabled={loading}

                    >

                        {

                            loading ?

                            "Uploading..."

                            :

                            "Upload CSV"

                        }

                    </button>

                </motion.div>
                                {/* ================= RIGHT ================= */}

                <motion.div

                    className="right-section"

                    initial={{ opacity: 0, x: 50 }}

                    animate={{ opacity: 1, x: 0 }}

                    transition={{ duration: .6 }}

                >

                    {/* ================= STATS ================= */}

                    <div className="stats-grid">

                        <div className="glass-card stat-card">

                            <FaUsers className="stat-icon blue" />

                            <h2>

                                {stats.uploaded}

                            </h2>

                            <p>

                                Total Records

                            </p>

                        </div>

                        <div className="glass-card stat-card">

                            <FaCheckCircle className="stat-icon green" />

                            <h2>

                                {stats.inserted}

                            </h2>

                            <p>

                                Successfully Added

                            </p>

                        </div>

                        <div className="glass-card stat-card">

                            <FaExclamationTriangle className="stat-icon orange" />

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

                            <FaHistory />

                            <h2>

                                Recent Uploads

                            </h2>

                        </div>

                        {

                            recentUploads.length === 0 ?

                            (

                                <div className="empty-history">

                                    No uploads yet.

                                </div>

                            )

                            :

                            (

                                recentUploads.map((item, index) => (

                                    <div

                                        key={index}

                                        className="history-item"

                                    >

                                        <div>

                                            <strong>

                                                {item.name}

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

export default UploadStudents;