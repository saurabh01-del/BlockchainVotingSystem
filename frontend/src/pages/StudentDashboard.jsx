import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { getBlockchainStatus } from "../api/blockchainApi";
import {
    FaUserGraduate,
    FaCube,
    FaCheckCircle,
    FaSignOutAlt,
    FaUniversity,
    FaUserTie
} from "react-icons/fa";

import { motion } from "framer-motion";

import "../styles/Dashboard.css";

import {
    getActiveElection
} from "../api/electionApi";

import {
    getCandidatesByElection
} from "../api/candidateApi";

import {
    castVote
} from "../api/voteApi";

function StudentDashboard() {

    const navigate = useNavigate();

    const [student, setStudent] = useState(null);

    const [election, setElection] = useState(null);

    const [candidates, setCandidates] = useState([]);

    const [loading, setLoading] = useState(true);

    const [showCandidates, setShowCandidates] = useState(false);

    const [hasVoted, setHasVoted] = useState(false);

    const [transactionHash, setTransactionHash] = useState("");
    const [blockchain, setBlockchain] = useState(null);

    // ===============================
    // Load Dashboard
    // ===============================

    useEffect(() => {

        const savedStudent = JSON.parse(
            localStorage.getItem("student")
        );

        if (!savedStudent) {

            navigate("/student");

            return;

        }

        setStudent(savedStudent);

        setHasVoted(savedStudent.hasVoted);

        loadElection();
        loadBlockchain();
    }, []);

    // ===============================
    // Load Active Election
    // ===============================

    const loadElection = async () => {

        try {

            const response = await getActiveElection();

            if (response.data.success) {

                setElection(response.data.election);

                loadCandidates(response.data.election._id);

            }

            setLoading(false);

        }

        catch (err) {

            console.log(err);

            setLoading(false);

        }

    };

    // ===============================
    // Load Candidates
    // ===============================

    const loadCandidates = async (id) => {

        try {

            const response = await getCandidatesByElection(id);

            if (response.data.success) {

                setCandidates(response.data.candidates);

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

};

    // ===============================
    // Logout
    // ===============================

    const logout = () => {

        localStorage.removeItem("student");

        localStorage.removeItem("token");

        navigate("/student");

    };    // ===============================
    // Vote
    // ===============================

    const handleVote = async (candidateId) => {

        try {

            if (hasVoted) {

    await Swal.fire({
        icon: "warning",
        title: "Already Voted",
        text: "Each student can vote only once.",
        confirmButtonColor: "#ffc107",
        background: "#102542",
        color: "#ffffff"
    });

    return;

}
          const result = await Swal.fire({
    title: "Confirm Vote",
    text: "Once submitted, your vote cannot be changed.",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Cast Vote",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#198754",
    cancelButtonColor: "#dc3545",
    background: "#102542",
    color: "#ffffff"
});

if (!result.isConfirmed) return;

            const response = await castVote({
                studentId: student._id,
                electionId: election._id,
                candidateId: candidateId
            });

            if (response.data.success) {

    setHasVoted(true);

    setTransactionHash(response.data.transactionHash || "");

    await Swal.fire({
        icon: "success",
        title: "Vote Recorded!",
        text: "Your vote has been securely stored on the blockchain.",
        confirmButtonColor: "#0d6efd",
        background: "#102542",
        color: "#ffffff"
    });

}

        }

        catch (err) {

            console.log(err);

            alert(
                err.response?.data?.message ||
                "Voting Failed"
            );

        }

    };

    // ===============================
    // Loading
    // ===============================

    if (loading) {

        return (

            <div className="loading-screen">

                <div className="loader"></div>

                <h2>Loading Dashboard...</h2>

            </div>

        );

    }

    // ===============================
    // UI
    // ===============================

    return (

        <div className="dashboard-container">

            {/* Header */}

            <motion.div

                className="dashboard-header"

                initial={{ opacity: 0, y: -40 }}

                animate={{ opacity: 1, y: 0 }}

                transition={{ duration: .6 }}

            >

                <div>

                    <h1>

                        Blockchain Voting Dashboard

                    </h1>

                    <p>

                        Secure • Transparent • Immutable

                    </p>

                </div>

                <button

                    className="logout-btn"

                    onClick={logout}

                >

                    <FaSignOutAlt />

                    Logout

                </button>

            </motion.div>

            {/* Student + Blockchain */}

            <div className="dashboard-top">

                {/* Student Card */}

                <motion.div

                    className="student-card"

                    initial={{ opacity: 0, x: -40 }}

                    animate={{ opacity: 1, x: 0 }}

                    transition={{ duration: .6 }}

                >

                    <div className="student-avatar">

                        <FaUserGraduate />

                    </div>

                    <div>

                        <h2>

                            Welcome Back,

                        </h2>

                        <h1>

                            {student?.name}

                        </h1>

                        <p>

                            <strong>

                                Enrollment

                            </strong>

                            <br />

                            {student?.enrollment}

                        </p>

                        <p>

                            <strong>

                                Course

                            </strong>

                            <br />

                            {student?.course}

                        </p>

                        <p>

                            <strong>

                                Year

                            </strong>

                            <br />

                            {student?.year}

                        </p>

                        <p>

                            <strong>

                                Status

                            </strong>

                            <br />

                            {

                                hasVoted ?

                                <span className="voted">

                                    <FaCheckCircle />

                                    Already Voted

                                </span>

                                :

                                <span className="not-voted">

                                    Eligible To Vote

                                </span>

                            }

                        </p>

                    </div>

                </motion.div>

                {/* Blockchain Card */}

                <motion.div
    className="blockchain-card"
>

   <h2 className="blockchain-title">
    <FaCube className="gold-icon" />
    <span className="blockchain-text">
        Blockchain Status
    </span>
</h2>

    <div className="chain-box">

        <h4>Status</h4>

        <span className="chain-live">

            {blockchain?.status}

        </span>

    </div>

    <div className="chain-box">

        <h4>Network</h4>

        <p>

            {blockchain?.network}

        </p>

    </div>

    <div className="chain-box">

        <h4>Latest Block</h4>

        <p>

            {blockchain?.latestBlock}

        </p>

    </div>

    <div className="chain-box">

        <h4>Gas Price</h4>

        <p>

            {blockchain?.gasPrice} Gwei

        </p>

    </div>

    <div className="chain-box">

        <h4>Contract</h4>

        <p className="contract-address">

            {blockchain?.contract}

        </p>

    </div>

</motion.div>

            </div>

            {/* ===== Part 2 starts below ===== */}            {/* ===========================
                Active Election
            =========================== */}

            {

                election && (

                    <motion.div

                        className="election-card"

                        initial={{ opacity: 0, y: 30 }}

                        animate={{ opacity: 1, y: 0 }}

                        transition={{ duration: .6 }}

                    >

                        <div className="live-badge">

                            🟢 LIVE ELECTION

                        </div>

                        <h2>

                            {election.title}

                        </h2>

                        <p>

                            {election.description}

                        </p>

                        <button

                            className="enter-election-btn"

                            onClick={() =>
                                setShowCandidates(!showCandidates)
                            }

                        >

                            {

                                showCandidates ?

                                "Hide Candidates"

                                :

                                "Enter Voting Booth"

                            }

                        </button>

                    </motion.div>

                )

            }

            {/* ===========================
                Statistics
            =========================== */}

            <div className="stats-grid">

                <motion.div

                    className="stat-card"

                    whileHover={{ scale: 1.05 }}

                >

                    <FaUniversity className="stat-icon gold-stat-icon"/>

                    <h2>

                        {candidates.length}

                    </h2>

                    <p>

                        Candidates

                    </p>

                </motion.div>

                <motion.div

                    className="stat-card"

                    whileHover={{ scale: 1.05 }}

                >

              <FaUserGraduate className="stat-icon gold-stat-icon"/>

                    <h2>

                        {

                            hasVoted ?

                            "YES"

                            :

                            "NO"

                        }

                    </h2>

                    <p>

                        Vote Cast

                    </p>

                </motion.div>

                <motion.div

                    className="stat-card"

                    whileHover={{ scale: 1.05 }}

                >

                    <FaCube className="stat-icon gold-stat-icon"/>

                    <h2>

                        Hardhat

                    </h2>

                    <p>

                        Blockchain

                    </p>

                </motion.div>

            </div>

            {/* ===========================
                Candidates
            =========================== */}

            {

                showCandidates && (

                    <>

                        <h2 className="section-title">

                            🗳 Candidates

                        </h2>

                        <div className="candidate-grid">

                            {

                                candidates.map((candidate,index)=>(

                                    <motion.div

                                        key={candidate._id}

                                        className="candidate-card"

                                        initial={{

                                            opacity:0,

                                            y:40

                                        }}

                                        animate={{

                                            opacity:1,

                                            y:0

                                        }}

                                        transition={{

                                            delay:index*.15

                                        }}

                                        whileHover={{

                                            scale:1.03

                                        }}

                                    >

                                        <div className="candidate-image">

                                            <FaUserTie/>

                                        </div>

                                        <h2>

                                            {candidate.name}

                                        </h2>

                                        <span className="party-badge">

                                            {candidate.party}

                                        </span>

                                        <p>

                                            {

                                                candidate.manifesto ||

                                                "No manifesto available."

                                            }

                                        </p>

                                        <button

                                            className="vote-btn"

                                            disabled={hasVoted}

                                            onClick={()=>

                                                handleVote(

                                                    candidate._id

                                                )

                                            }

                                        >

                                            {

                                                hasVoted ?

                                                "Vote Submitted"

                                                :

                                                "🗳 Cast Vote"

                                            }

                                        </button>

                                    </motion.div>

                                ))

                            }

                        </div>

                    </>

                )

            }

            {/* ===========================
                Transaction
            =========================== */}

            {

                transactionHash && (

                    <motion.div

                        className="transaction-card"

                        initial={{

                            opacity:0,

                            y:40

                        }}

                        animate={{

                            opacity:1,

                            y:0

                        }}

                    >

                        <h2>

                            ⛓ Blockchain Transaction

                        </h2>

                        <p>

                            <strong>

                                Status :

                            </strong>

                            <span className="chain-live">

                                Verified

                            </span>

                        </p>

                        <p>

                            <strong>

                                Network :

                            </strong>

                            Hardhat Localhost

                        </p>

                        <p>

                            <strong>

                                Transaction Hash

                            </strong>

                        </p>

                        <code>

                            {transactionHash}

                        </code>

                    </motion.div>

                )

            }

        </div>

    );

}

export default StudentDashboard;
