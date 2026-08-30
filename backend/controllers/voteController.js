const { supabase, formatVote } = require("../database/db");
const votingContract = require("../blockchain/blockchain");

// ==========================================
// CAST VOTE
// ==========================================
const castVote = async (req, res) => {
    try {
        const {
            studentId,
            candidateId,
            electionId
        } = req.body;

        // ==========================
        // Student
        // ==========================
        const { data: student, error: studentErr } = await supabase
            .from("students")
            .select("*")
            .eq("id", studentId)
            .maybeSingle();

        if (studentErr) throw studentErr;

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        // ==========================
        // Election
        // ==========================
        const { data: election, error: electErr } = await supabase
            .from("elections")
            .select("*")
            .eq("id", electionId)
            .maybeSingle();

        if (electErr) throw electErr;

        if (!election) {
            return res.status(404).json({
                success: false,
                message: "Election not found."
            });
        }

        if (!election.is_active) {
            return res.status(400).json({
                success: false,
                message: "Election is not active."
            });
        }

        // ==========================
        // Candidate
        // ==========================
        const { data: candidate, error: candErr } = await supabase
            .from("candidates")
            .select("*")
            .eq("id", candidateId)
            .maybeSingle();

        if (candErr) throw candErr;

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: "Candidate not found."
            });
        }

        if (candidate.election_id !== electionId) {
            return res.status(400).json({
                success: false,
                message: "Candidate does not belong to this election."
            });
        }

        // ==========================
        // Already Voted?
        // ==========================
        const { data: existingVote, error: voteCheckErr } = await supabase
            .from("votes")
            .select("id")
            .eq("student_id", studentId)
            .eq("election_id", electionId)
            .maybeSingle();

        if (voteCheckErr) throw voteCheckErr;

        if (existingVote) {
            return res.status(400).json({
                success: false,
                message: "You have already voted in this election."
            });
        }

        // ==========================
        // Blockchain Vote
        // ==========================
        let txHash = "0x" + Math.random().toString(16).slice(2);
        try {
            const tx = await votingContract.vote(candidate.blockchain_id || 0);
            await tx.wait();
            txHash = tx.hash;
        } catch (bcError) {
            console.error("Blockchain vote error:", bcError);
            return res.status(500).json({
                success: false,
                message: "Blockchain transaction failed: " + bcError.message
            });
        }

        // ==========================
        // Increase Candidate Votes
        // ==========================
        await supabase
            .from("candidates")
            .update({ votes: (candidate.votes || 0) + 1 })
            .eq("id", candidate.id);

        // Update student has_voted status
        await supabase
            .from("students")
            .update({ has_voted: true })
            .eq("id", student.id);

        // ==========================
        // Save Vote
        // ==========================
        const { data: vote, error: voteInsertErr } = await supabase
            .from("votes")
            .insert([{
                student_id: student.id,
                election_id: election.id,
                candidate_id: candidate.id,
                transaction_hash: txHash
            }])
            .select()
            .single();

        if (voteInsertErr) throw voteInsertErr;

        res.status(200).json({
            success: true,
            message: "Vote Cast Successfully",
            transactionHash: txHash,
            vote: formatVote(vote)
        });

    } catch (error) {
        console.error("castVote error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================================
// CHECK VOTE STATUS
// ==========================================
const checkVoteStatus = async (req, res) => {
    try {
        const { studentId, electionId } = req.params;

        const { data: vote, error } = await supabase
            .from("votes")
            .select("id")
            .eq("student_id", studentId)
            .eq("election_id", electionId)
            .maybeSingle();

        if (error) throw error;

        res.json({
            success: true,
            hasVoted: Boolean(vote)
        });

    } catch (error) {
        console.error("checkVoteStatus error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    castVote,
    checkVoteStatus
};