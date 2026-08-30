import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
    FaPlus,
    FaPlay,
    FaStop,
    FaTrash,
    FaCalendarAlt,
    FaVoteYea
} from "react-icons/fa";

import "../styles/ElectionManagement.css";

import {
    createElection,
    getAllElections,
    startElection,
    stopElection,
    deleteElection
} from "../api/electionApi";

function ElectionManagement() {

    const [elections, setElections] = useState([]);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({

        title: "",

        description: "",

        startTime: "",

        endTime: ""

    });

    useEffect(() => {

        loadElections();

    }, []);

    // ===============================
    // Load Elections
    // ===============================

    const loadElections = async () => {

        try {

            setLoading(true);

            const res = await getAllElections();

            if (res.data.success) {

                setElections(res.data.elections);

            }

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    };

    // ===============================
    // Input Change
    // ===============================

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    // ===============================
    // Create Election
    // ===============================

    const handleCreate = async () => {

        if (

            !form.title ||

            !form.startTime ||

            !form.endTime

        ) {

            alert("Please fill all required fields.");

            return;

        }

        try {

            setLoading(true);

            await createElection(form);

            alert("Election Created Successfully");

            setForm({

                title: "",

                description: "",

                startTime: "",

                endTime: ""

            });

            loadElections();

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Failed to create election."

            );

        }

        finally {

            setLoading(false);

        }

    };

    // ===============================
    // Start Election
    // ===============================

    const handleStart = async (id) => {

        try {

            await startElection(id);

            loadElections();

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Unable to start election."

            );

        }

    };

    // ===============================
    // Stop Election
    // ===============================

    const handleStop = async (id) => {

        try {

            await stopElection(id);

            loadElections();

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Unable to stop election."

            );

        }

    };

    // ===============================
    // Delete Election
    // ===============================

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this election?"))

            return;

        try {

            await deleteElection(id);

            loadElections();

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Unable to delete election."

            );

        }

    };    return (

        <div className="election-page">

            {/* ================= HEADER ================= */}

            <motion.div

                className="election-header"

                initial={{ opacity:0, y:-30 }}

                animate={{ opacity:1, y:0 }}

                transition={{ duration:.6 }}

            >

                <div>

                    <h1>🗳 Election Management</h1>

                    <p>

                        Create, start and manage blockchain elections.

                    </p>

                </div>

            </motion.div>

            {/* ================= CREATE ELECTION ================= */}

            <div className="glass-card create-election-card">

                <h2>

                    <FaPlus />

                    Create New Election

                </h2>

                <div className="form-grid">

                    <input

                        className="modern-input"

                        type="text"

                        name="title"

                        placeholder="Election Title"

                        value={form.title}

                        onChange={handleChange}

                    />

                    <textarea

                        className="modern-input"

                        name="description"

                        placeholder="Election Description"

                        value={form.description}

                        onChange={handleChange}

                    />

                    <div>

                        <label>

                            Start Time

                        </label>

                        <input

                            className="modern-input"

                            type="datetime-local"

                            name="startTime"

                            value={form.startTime}

                            onChange={handleChange}

                        />

                    </div>

                    <div>

                        <label>

                            End Time

                        </label>

                        <input

                            className="modern-input"

                            type="datetime-local"

                            name="endTime"

                            value={form.endTime}

                            onChange={handleChange}

                        />

                    </div>

                </div>

                <button

                    className="create-btn"

                    onClick={handleCreate}

                    disabled={loading}

                >

                    {

                        loading

                        ?

                        "Creating..."

                        :

                        "➕ Create Election"

                    }

                </button>

            </div>

            {/* ================= ELECTION LIST ================= */}

            <h2 className="section-title">

                Current Elections

            </h2>

            <div className="election-grid">

                {

                    elections.length === 0 ?

                    (

                        <div className="empty-box">

                            <h2>

                                No Elections Found

                            </h2>

                            <p>

                                Create your first election.

                            </p>

                        </div>

                    )

                    :

                    (

                        elections.map((election)=>(

                            <motion.div

                                key={election._id}

                                className="glass-card election-card"

                                whileHover={{ y:-8 }}

                            >

                                <h2>

                                    {election.title}

                                </h2>

                                <p>

                                    {election.description}

                                </p>

                                <div className="election-info">

                                    <p>

                                        <FaCalendarAlt />

                                        <strong>

                                            Start:

                                        </strong>

                                        {" "}

                                        {

                                            new Date(

                                                election.startTime

                                            ).toLocaleString()

                                        }

                                    </p>

                                    <p>

                                        <FaCalendarAlt />

                                        <strong>

                                            End:

                                        </strong>

                                        {" "}

                                        {

                                            new Date(

                                                election.endTime

                                            ).toLocaleString()

                                        }

                                    </p>

                                    <p>

                                        <FaVoteYea />

                                        <strong>

                                            Status:

                                        </strong>

                                        {" "}

                                        {

                                            election.isActive ?

                                            <span className="status active">

                                                🟢 Active

                                            </span>

                                            :

                                            <span className="status inactive">

                                                🔴 Inactive

                                            </span>

                                        }

                                    </p>

                                </div>

                                <div className="action-buttons">

                                    {

                                        election.isActive ?

                                        (

                                            <button

                                                className="stop-btn"

                                                onClick={()=>

                                                    handleStop(election._id)

                                                }

                                            >

                                                <FaStop />

                                                Stop

                                            </button>

                                        )

                                        :

                                        (

                                            <button

                                                className="start-btn"

                                                onClick={()=>

                                                    handleStart(election._id)

                                                }

                                            >

                                                <FaPlay />

                                                Start

                                            </button>

                                        )

                                    }

                                    <button

                                        className="delete-btn"

                                        onClick={()=>

                                            handleDelete(election._id)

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

export default ElectionManagement;