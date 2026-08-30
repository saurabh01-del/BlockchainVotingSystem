import "../styles/Candidate.css";

function CandidateCard({

    candidate,

    hasVoted,

    electionActive,

    onVote

}) {

    return (

        <div className="candidate-card">

            <h2>{candidate.name}</h2>

            <p>
                <strong>Party :</strong> {candidate.party}
            </p>

            <p>
                <strong>Symbol :</strong> {candidate.symbol || "N/A"}
            </p>

            <p>
                <strong>Manifesto :</strong>
            </p>

            <p>
                {candidate.manifesto || "No manifesto available."}
            </p>

            <p>
                <strong>Votes :</strong> {candidate.votes}
            </p>

            {

                !electionActive ?

                (

                    <button

                        className="vote-btn disabled-btn"

                        disabled

                    >

                        Election Closed

                    </button>

                )

                :

                hasVoted ?

                (

                    <button

                        className="vote-btn voted-btn"

                        disabled

                    >

                        ✅ Already Voted

                    </button>

                )

                :

                (

                    <button

                        className="vote-btn"

                        onClick={() => onVote(candidate._id)}

                    >

                        🗳 Vote Now

                    </button>

                )

            }

        </div>

    );

}

export default CandidateCard;