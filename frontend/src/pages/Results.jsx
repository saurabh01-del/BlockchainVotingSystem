import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
    FaTrophy,
    FaVoteYea,
    FaUsers,
    FaChartBar,
    FaMedal
} from "react-icons/fa";

import "../styles/Results.css";

import { getAllElections } from "../api/electionApi";
import { getCandidatesByElection } from "../api/candidateApi";

function Results() {

    const [elections, setElections] = useState([]);

    const [selectedElection, setSelectedElection] = useState("");

    const [candidates, setCandidates] = useState([]);

    const [winner, setWinner] = useState(null);

    const [totalVotes, setTotalVotes] = useState(0);

    const [loading, setLoading] = useState(true);

    // ===============================
    // Load Completed Elections
    // ===============================

    useEffect(() => {

        loadElections();

    }, []);

    const loadElections = async () => {

        try {

            const response = await getAllElections();

            if (response.data.success) {

                const completed = response.data.elections.filter(

                    election =>

                        election.isActive === false &&
                        new Date(election.endTime) < new Date()

                );

                setElections(completed);

            }

        }

        catch (err) {

            console.log(err);

        }

        finally {

            setLoading(false);

        }

    };// ===============================
// Load Candidates
// ===============================

const handleElection = async (e) => {

    const id = e.target.value;

    setSelectedElection(id);

    if (!id) {

        setCandidates([]);

        setWinner(null);

        setTotalVotes(0);

        return;

    }

    try {

        const response = await getCandidatesByElection(id);

        if (response.data.success) {

            const sorted = [...response.data.candidates].sort(

                (a, b) => b.votes - a.votes

            );

            setCandidates(sorted);

            // ===============================
            // Calculate Total Votes
            // ===============================

            const total = sorted.reduce(

                (sum, candidate) => sum + candidate.votes,

                0

            );

            setTotalVotes(total);

            // ===============================
            // Winner Logic
            // ===============================

            if (sorted.length === 0) {

                setWinner(null);

            }

            else if (total === 0) {

                // Nobody voted

                setWinner(null);

            }

            else {

                // Highest vote candidate

                setWinner(sorted[0]);

            }

        }

    }

    catch (err) {

        console.log(err);

    }

};return (

<div className="results-page">

    {/* ================= HEADER ================= */}

    <motion.div

        className="results-header"

        initial={{ opacity:0, y:-30 }}

        animate={{ opacity:1, y:0 }}

        transition={{ duration:.5 }}

    >

        <h1>🏆 Election Results</h1>

        <p>Blockchain Verified Election Results</p>

    </motion.div>

    {

        loading ?

        (

            <div className="loading-box">

                <h2>Loading Results...</h2>

            </div>

        )

        :

        (

            <>

                {/* ================= SELECT ================= */}

                <div className="election-select">

                    <select

                        value={selectedElection}

                        onChange={handleElection}

                    >

                        <option value="">

                            Select Completed Election

                        </option>

                        {

                            elections.map((election)=>(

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

                {

                    selectedElection === ""

                    ?

                    (

                        <div className="empty-result">

                            <h2>Please Select an Election</h2>

                        </div>

                    )

                    :

                    candidates.length===0

                    ?

                    (

                        <div className="empty-result">

                            <h2>No Result Available</h2>

                        </div>

                    )

                    :

                    (

                        <>

                            {/* ================= WINNER ================= */}

                            {

                                winner ?

                                (

                                    <motion.div

                                        className="winner-card"

                                        initial={{ opacity:0, y:25 }}

                                        animate={{ opacity:1, y:0 }}

                                        transition={{ duration:.5 }}

                                    >

                                        <div className="winner-left">

                                            <FaTrophy className="winner-icon"/>

                                            <div>

                                                <h4>WINNER</h4>

                                                <h1>{winner.name}</h1>

                                                <p>{winner.party}</p>

                                                <span>{winner.symbol}</span>

                                            </div>

                                        </div>

                                        <div className="winner-right">

                                            <h2>{winner.votes}</h2>

                                            <p>Votes</p>

                                        </div>

                                    </motion.div>

                                )

                                :

                                (

                                    <motion.div

                                        className="winner-card"

                                        initial={{ opacity:0, y:25 }}

                                        animate={{ opacity:1, y:0 }}

                                        transition={{ duration:.5 }}

                                    >

                                        <div className="winner-left">

                                            <FaTrophy className="winner-icon"/>

                                            <div>

                                                <h4>RESULT</h4>

                                                <h1>No Winner Yet</h1>

                                                <p>

                                                    No votes have been cast for this election.

                                                </p>

                                            </div>

                                        </div>

                                    </motion.div>

                                )

                            }

                            {/* ================= STATISTICS ================= */}

                            <div className="stats-grid">

                                <div className="stat-card">

                                    <FaVoteYea className="stat-icon"/>

                                    <h2>{totalVotes}</h2>

                                    <p>Total Votes</p>

                                </div>

                                <div className="stat-card">

                                    <FaUsers className="stat-icon"/>

                                    <h2>{candidates.length}</h2>

                                    <p>Candidates</p>

                                </div>

                                <div className="stat-card">

                                    <FaMedal className="stat-icon"/>

                                    <h2>

                                        {

                                            winner

                                            ?

                                            1

                                            :

                                            "-"

                                        }

                                    </h2>

                                    <p>Winner</p>

                                </div>

                                <div className="stat-card">

                                    <FaChartBar className="stat-icon"/>

                                    <h2>

                                        {

                                            winner && totalVotes>0

                                            ?

                                            Math.round(

                                                (winner.votes/totalVotes)*100

                                            )

                                            :

                                            0

                                        }

                                        %

                                    </h2>

                                    <p>Vote Share</p>

                                </div>

                            </div>

                            {/* ================= CANDIDATE RESULTS ================= */}{/* ================= CANDIDATE RESULTS ================= */}

<div className="candidate-results">

{

    candidates.map((candidate,index)=>{

        const percentage =

            totalVotes===0

            ?

            0

            :

            Math.round(

                (candidate.votes/totalVotes)*100

            );

        return(

            <motion.div

                key={candidate._id}

                className={`candidate-card-result

                    ${index===0 && winner ? "gold" : ""}

                    ${index===1 && winner ? "silver" : ""}

                    ${index===2 && winner ? "bronze" : ""}

                `}

                initial={{opacity:0,y:20}}

                animate={{opacity:1,y:0}}

                transition={{

                    delay:index*.15

                }}

            >

                <div className="candidate-header">

                    <div>

                        <h2>

                            {

                                winner

                                ?

                                index===0

                                ?

                                "🥇"

                                :

                                index===1

                                ?

                                "🥈"

                                :

                                index===2

                                ?

                                "🥉"

                                :

                                `#${index+1}`

                                :

                                `#${index+1}`

                            }

                            {" "}

                            {candidate.name}

                        </h2>

                        <p>

                            {candidate.party}

                        </p>

                    </div>

                    <div className="vote-box">

                        <h2>

                            {candidate.votes}

                        </h2>

                        <span>

                            Votes

                        </span>

                    </div>

                </div>

                <div className="progress">

                    <motion.div

                        className="progress-fill"

                        initial={{width:0}}

                        animate={{

                            width:`${percentage}%`

                        }}

                        transition={{

                            duration:1

                        }}

                    />

                </div>

                <div className="progress-info">

                    <span>

                        Vote Share

                    </span>

                    <strong>

                        {percentage}%

                    </strong>

                </div>

                <p className="manifesto">

                    {

                        candidate.manifesto ||

                        "No Manifesto Available"

                    }

                </p>

            </motion.div>

        );

    })

}

</div>

                        </>

                    )

                }

            </>

        )

    }

</div>

);

}

export default Results;