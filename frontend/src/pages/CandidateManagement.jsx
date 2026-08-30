import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
    FaUniversity,
    FaPlus,
    FaSearch,
    FaUserTie,
    FaVoteYea,
    FaTrash
} from "react-icons/fa";

import "../styles/CandidateManagement.css";

import {
    addCandidate,
    deleteCandidate,
    getCandidatesByElection
} from "../api/candidateApi";

import {
    getAllElections
} from "../api/electionApi";

function CandidateManagement() {

    const [elections, setElections] = useState([]);

    const [selectedElection, setSelectedElection] = useState("");

    const [candidates, setCandidates] = useState([]);

    const [loading, setLoading] = useState(false);

    const [search, setSearch] = useState("");

    const [form, setForm] = useState({

        name: "",

        party: "",

        symbol: "",

        manifesto: ""

    });

    useEffect(() => {

        loadElections();

    }, []);

    // ===========================
    // Load Elections
    // ===========================

    const loadElections = async () => {

        try {

            setLoading(true);

            const res = await getAllElections();

            setElections(res.data.elections || []);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    };

    // ===========================
    // Load Candidates
    // ===========================

    const loadCandidates = async (id) => {

        if (!id) {

            setCandidates([]);

            return;

        }

        try {

            setLoading(true);

            const res = await getCandidatesByElection(id);

            setCandidates(res.data.candidates || []);

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    };

    // ===========================

    const handleElection = (e) => {

        const id = e.target.value;

        setSelectedElection(id);

        loadCandidates(id);

    };

    // ===========================

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    // ===========================

    const handleAdd = async () => {

        if (!selectedElection) {

            alert("Please select election first.");

            return;

        }

        if (!form.name || !form.party) {

            alert("Candidate name and party are required.");

            return;

        }

        try {

            await addCandidate({

                ...form,

                electionId: selectedElection

            });

            alert("Candidate Added Successfully");

            setForm({

                name: "",

                party: "",

                symbol: "",

                manifesto: ""

            });

            loadCandidates(selectedElection);

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Unable to add candidate"

            );

        }

    };

    // ===========================

    const handleDelete = async (id) => {

        if (!window.confirm("Delete Candidate?"))

            return;

        await deleteCandidate(id);

        loadCandidates(selectedElection);

    };

    // ===========================

    const filteredCandidates = candidates.filter((candidate) =>

        candidate.name.toLowerCase().includes(search.toLowerCase()) ||

        candidate.party.toLowerCase().includes(search.toLowerCase())

    );    return (

        <div className="candidate-page">

            {/* ================= HEADER ================= */}

            <motion.div
                className="candidate-header"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div>
                    <h1>👥 Candidate Management</h1>
                    <p>
                        Add and manage election candidates securely.
                    </p>
                </div>
            </motion.div>

            {/* ================= SELECT ELECTION ================= */}

            <div className="glass-card election-card">

                <div className="card-title">

                    <FaUniversity />

                    <h2>Select Election</h2>

                </div>

                <select

                    className="modern-input"

                    value={selectedElection}

                    onChange={handleElection}

                >

                    <option value="">Choose Election</option>

                    {

                        elections.map((election) => (

                            <option

                                key={election._id}

                                value={election._id}

                            >

                                {election.title}

                            </option>

                        ))

                    }

                </select>

            </div>

            {/* ================= ADD FORM ================= */}

            <div className="glass-card add-form">

                <h2>

                    <FaPlus />

                    Add Candidate

                </h2>

                <div className="form-grid">

                    <input

                        className="modern-input"

                        name="name"

                        placeholder="Candidate Name"

                        value={form.name}

                        onChange={handleChange}

                    />

                    <input

                        className="modern-input"

                        name="party"

                        placeholder="Party"

                        value={form.party}

                        onChange={handleChange}

                    />

                    <input

                        className="modern-input"

                        name="symbol"

                        placeholder="Election Symbol"

                        value={form.symbol}

                        onChange={handleChange}

                    />

                    <textarea

                        className="modern-input"

                        rows="4"

                        name="manifesto"

                        placeholder="Manifesto"

                        value={form.manifesto}

                        onChange={handleChange}

                    />

                </div>

                <button

                    className="add-candidate-btn"

                    onClick={handleAdd}

                    disabled={loading}

                >

                    {loading ? "Adding..." : "➕ Add Candidate"}

                </button>

            </div>

            {/* ================= SEARCH ================= */}

            <div className="search-box">

                <FaSearch />

                <input

                    className="modern-input"

                    placeholder="Search Candidate..."

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                />

            </div>

            {/* ================= CANDIDATES ================= */}

            <div className="candidate-grid">

                {

                    !selectedElection ? (

                        <div className="empty-box">

                            <h2>🗳 Select an Election</h2>

                            <p>

                                Select an election above to manage candidates.

                            </p>

                        </div>

                    ) : filteredCandidates.length === 0 ? (

                        <div className="empty-box">

                            <h2>No Candidates Found</h2>

                            <p>

                                Add your first candidate.

                            </p>

                        </div>

                    ) : (

                        filteredCandidates.map((candidate) => (

                            <motion.div

                                key={candidate._id}

                                className="candidate-card glass-card"

                                whileHover={{ y: -8 }}

                            >

                                <div className="candidate-avatar">

                                    <FaUserTie />

                                </div>

                                <h2>{candidate.name}</h2>

                                <span className="party-badge">

                                    {candidate.party}

                                </span>
                                <div className="candidate-symbol">

    {candidate.symbol}

</div>

                                <p className="manifesto">

                                    {

                                        candidate.manifesto ||

                                        "No manifesto available."

                                    }

                                </p>

                                <div className="candidate-info">

                                    <div>

                                        <strong>

                                            Blockchain ID

                                        </strong>

                                        <span>

                                            {

                                                candidate.blockchainId ||

                                                0

                                            }

                                        </span>

                                    </div>

                                    <div>

                                        <strong>

                                            Votes

                                        </strong>

                                        <span>

                                            <FaVoteYea />

                                            {candidate.votes}

                                        </span>

                                    </div>

                                </div>

                                <div className="candidate-actions">

                                    <button className="edit-btn">

                                        ✏ Edit

                                    </button>

                                    <button

                                        className="delete-btn"

                                        onClick={() =>

                                            handleDelete(candidate._id)

                                        }

                                    >

                                        <FaTrash />

                                        Delete

                                    </button>

                                </div>

                            </motion.div>

                        ))

                    )

                }

            </div>

        </div>

    );

}

export default CandidateManagement;