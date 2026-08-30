import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
    FaUserGraduate,
    FaUsers,
    FaVoteYea,
    FaChartPie,
    FaUniversity,
    FaDatabase,
    FaBolt
} from "react-icons/fa";

import "../styles/AdminDashboard.css";
import { getDashboardStats } from "../api/dashboardApi";
import { getBlockchainStatus } from "../api/blockchainApi";

function AdminDashboard() {

    const [stats, setStats] = useState({

        studentCount: 0,

        candidateCount: 0,

        voteCount: 0,

        votingPercentage: 0,

        electionName: "No Active Election",

        isActive: false

    });

    const [blockchain, setBlockchain] = useState(null);

    useEffect(() => {

        loadDashboard();

        loadBlockchain();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await getDashboardStats();

            if (response.data.success) {

                setStats(response.data.stats);

            }

        }

        catch (err) {

            console.log(err);

        }

    };

    const loadBlockchain = async () => {

        try {

            const response = await getBlockchainStatus();

            if (response.data.success) {

                setBlockchain(response.data.blockchain);

            }

        }

        catch (err) {

            console.log(err);

        }

    };    return (

        <div className="admin-dashboard">

            {/* ================= Header ================= */}

            <motion.div

                className="admin-header"

                initial={{ opacity: 0, y: -40 }}

                animate={{ opacity: 1, y: 0 }}

                transition={{ duration: .6 }}

            >

                <div>

                    <h1>🗳 Blockchain Voting Admin</h1>

                    <p>

                        Secure • Transparent • Immutable

                    </p>

                </div>

                <div className="header-status">

                    <span className="live-dot"></span>

                    {

                        stats.isActive

                            ?

                            "Election LIVE"

                            :

                            "Election Closed"

                    }

                </div>

            </motion.div>

            {/* ================= Statistics ================= */}

            <div className="stats-grid">

                <motion.div

                    className="glass-card stat-card"

                    whileHover={{ scale: 1.05 }}

                >

                    <FaUserGraduate className="stat-icon"/>

                    <h2>{stats.studentCount}</h2>

                    <p>Students</p>

                </motion.div>

                <motion.div

                    className="glass-card stat-card"

                    whileHover={{ scale: 1.05 }}

                >

                    <FaUsers className="stat-icon"/>

                    <h2>{stats.candidateCount}</h2>

                    <p>Candidates</p>

                </motion.div>

                <motion.div

                    className="glass-card stat-card"

                    whileHover={{ scale: 1.05 }}

                >

                    <FaVoteYea className="stat-icon"/>

                    <h2>{stats.voteCount}</h2>

                    <p>Votes Cast</p>

                </motion.div>

                <motion.div

                    className="glass-card stat-card"

                    whileHover={{ scale: 1.05 }}

                >

                    <FaChartPie className="stat-icon"/>

                    <h2>{stats.votingPercentage}%</h2>

                    <p>Voting</p>

                </motion.div>

            </div>

            {/* ================= Blockchain ================= */}

            <motion.div

                className="glass-card blockchain-card"

                initial={{ opacity:0 }}

                animate={{ opacity:1 }}

            >

                <h2>

                    <FaBolt/>

                    Blockchain Status

                </h2>

                <div className="chain-grid">

                    <div>

                        <h4>Status</h4>

                        <span className="chain-live">

                            {blockchain?.status}

                        </span>

                    </div>

                    <div>

                        <h4>Network</h4>

                        <p>{blockchain?.network}</p>

                    </div>

                    <div>

                        <h4>Latest Block</h4>

                        <p>{blockchain?.latestBlock}</p>

                    </div>

                    <div>

                        <h4>Gas Price</h4>

                        <p>{blockchain?.gasPrice} Gwei</p>

                    </div>

                    <div className="contract-box">

                        <h4>Contract</h4>

                        <code>

                            {blockchain?.contract}

                        </code>

                    </div>

                </div>

            </motion.div>

            {/* ================= Quick Actions ================= */}

            <h2 className="section-title">

                Quick Actions

            </h2>

            <div className="action-grid">

                <Link to="/admin/upload">

                    <motion.div

                        className="glass-card action-card"

                        whileHover={{ y:-8 }}

                    >

                        <FaDatabase className="action-icon"/>

                        <h3>Upload Students</h3>

                        <p>

                            Import CSV student database.

                        </p>

                    </motion.div>

                </Link>

                <Link to="/admin/candidates">

                    <motion.div

                        className="glass-card action-card"

                        whileHover={{ y:-8 }}

                    >

                        <FaUsers className="action-icon"/>

                        <h3>Manage Candidates</h3>

                        <p>

                            Add and remove candidates.

                        </p>

                    </motion.div>

                </Link>

                <Link to="/admin/election">

                    <motion.div

                        className="glass-card action-card"

                        whileHover={{ y:-8 }}

                    >

                        <FaUniversity className="action-icon"/>

                        <h3>Election Manager</h3>

                        <p>

                            Start and stop elections.

                        </p>

                    </motion.div>

                </Link>

                <Link to="/results">

                    <motion.div

                        className="glass-card action-card"

                        whileHover={{ y:-8 }}

                    >

                        <FaChartPie className="action-icon"/>

                        <h3>Results</h3>

                        <p>

                            View blockchain verified results.

                        </p>

                    </motion.div>

                </Link>

            </div>

        </div>

    );

}

export default AdminDashboard;