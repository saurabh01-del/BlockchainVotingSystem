const { supabase, formatCandidate } = require("../database/db");
const votingContract = require("../blockchain/blockchain");

// ===============================
// Add Candidate
// ===============================
const addCandidate = async (req, res) => {
    try {
        const {
            name,
            party,
            symbol,
            manifesto,
            electionId
        } = req.body;

        if (!electionId) {
            return res.status(400).json({
                success: false,
                message: "Election is required."
            });
        }

        // Check Election Exists
        const { data: election, error: electionError } = await supabase
            .from("elections")
            .select("id")
            .eq("id", electionId)
            .maybeSingle();

        if (electionError) throw electionError;

        if (!election) {
            return res.status(404).json({
                success: false,
                message: "Election not found."
            });
        }

        // Blockchain
        let blockchainId = 0;
        try {
            const tx = await votingContract.addCandidate(
                name,
                party
            );
            await tx.wait();

            blockchainId = Number(
                await votingContract.candidateCount()
            );
        } catch (bcError) {
            console.error("Blockchain candidate error:", bcError);
            // If blockchain call fails, bubble error or handle
            return res.status(500).json({
                success: false,
                message: "Blockchain transaction failed: " + bcError.message
            });
        }

        // Save Supabase
        const { data: candidate, error: insertError } = await supabase
            .from("candidates")
            .insert([{
                name,
                party,
                symbol: symbol || "",
                manifesto: manifesto || "",
                election_id: electionId,
                blockchain_id: blockchainId,
                votes: 0
            }])
            .select()
            .single();

        if (insertError) throw insertError;

        res.status(201).json({
            success: true,
            message: "Candidate Added Successfully.",
            candidate: formatCandidate(candidate)
        });

    } catch (error) {
        console.error("addCandidate error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ===============================
// Get All Candidates
// ===============================
const getCandidates = async (req, res) => {
    try {
        const { data: candidates, error } = await supabase
            .from("candidates")
            .select("*, elections(id, title)")
            .order("created_at", { ascending: false });

        if (error) throw error;

        res.json({
            success: true,
            candidates: (candidates || []).map(formatCandidate)
        });

    } catch (error) {
        console.error("getCandidates error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ===============================
// Get Candidates By Election
// ===============================
const getCandidatesByElection = async (req, res) => {
    try {
        const { data: candidates, error } = await supabase
            .from("candidates")
            .select("*")
            .eq("election_id", req.params.id)
            .order("created_at", { ascending: true });

        if (error) throw error;

        res.json({
            success: true,
            candidates: (candidates || []).map(formatCandidate)
        });

    } catch (error) {
        console.error("getCandidatesByElection error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ===============================
// Delete Candidate
// ===============================
const deleteCandidate = async (req, res) => {
    try {
        const { error } = await supabase
            .from("candidates")
            .delete()
            .eq("id", req.params.id);

        if (error) throw error;

        res.json({
            success: true,
            message: "Candidate Deleted."
        });

    } catch (error) {
        console.error("deleteCandidate error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addCandidate,
    getCandidates,
    getCandidatesByElection,
    deleteCandidate
};