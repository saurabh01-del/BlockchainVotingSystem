const { supabase, formatElection, formatCandidate } = require("../database/db");

// ==========================================
// GET ELECTION RESULT
// ==========================================
const getElectionResult = async (req, res) => {
    try {
        const { electionId } = req.params;

        // ===============================
        // Check Election
        // ===============================
        const { data: election, error: electionError } = await supabase
            .from("elections")
            .select("*")
            .eq("id", electionId)
            .maybeSingle();

        if (electionError) throw electionError;

        if (!election) {
            return res.status(404).json({
                success: false,
                message: "Election not found."
            });
        }

        // ===============================
        // Get Candidates
        // ===============================
        const { data: candidates, error: candidateError } = await supabase
            .from("candidates")
            .select("*")
            .eq("election_id", electionId)
            .order("votes", { ascending: false });

        if (candidateError) throw candidateError;

        if (!candidates || candidates.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No candidates found."
            });
        }

        // ===============================
        // Calculate Total Votes
        // ===============================
        let totalVotes = 0;
        candidates.forEach(candidate => {
            totalVotes += (candidate.votes || 0);
        });

        // ===============================
        // Winner
        // ===============================
        const formattedCandidates = candidates.map(formatCandidate);
        const winner = formattedCandidates[0];

        // ===============================
        // Result
        // ===============================
        res.status(200).json({
            success: true,
            election: formatElection(election),
            totalVotes,
            winner,
            candidates: formattedCandidates
        });

    } catch (error) {
        console.error("getElectionResult error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getElectionResult
};