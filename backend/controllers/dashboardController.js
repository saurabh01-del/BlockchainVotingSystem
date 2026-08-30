const { supabase } = require("../database/db");

// ======================================
// Dashboard Statistics
// ======================================
const getDashboardStats = async (req, res) => {
    try {
        // Total Registered Students
        const { count: totalStudents, error: studentCountErr } = await supabase
            .from("students")
            .select("*", { count: "exact", head: true });

        if (studentCountErr) throw studentCountErr;

        const studentCount = totalStudents || 0;

        // Find Active Election
        const { data: activeElection, error: electErr } = await supabase
            .from("elections")
            .select("*")
            .eq("is_active", true)
            .maybeSingle();

        if (electErr) throw electErr;

        // No Active Election
        if (!activeElection) {
            return res.json({
                success: true,
                stats: {
                    electionName: "No Active Election",
                    isActive: false,
                    candidateCount: 0,
                    voteCount: 0,
                    studentCount: studentCount,
                    votingPercentage: 0
                }
            });
        }

        // Candidates of Current Election
        const { count: candidateCount, error: candCountErr } = await supabase
            .from("candidates")
            .select("*", { count: "exact", head: true })
            .eq("election_id", activeElection.id);

        if (candCountErr) throw candCountErr;

        // Votes of Current Election
        const { count: voteCount, error: voteCountErr } = await supabase
            .from("votes")
            .select("*", { count: "exact", head: true })
            .eq("election_id", activeElection.id);

        if (voteCountErr) throw voteCountErr;

        const totalVotes = voteCount || 0;

        // Voting Percentage
        const votingPercentage =
            studentCount === 0
                ? 0
                : Number(((totalVotes / studentCount) * 100).toFixed(2));

        res.json({
            success: true,
            stats: {
                electionName: activeElection.title,
                isActive: true,
                candidateCount: candidateCount || 0,
                voteCount: totalVotes,
                studentCount: studentCount,
                votingPercentage
            }
        });

    } catch (error) {
        console.error("getDashboardStats error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getDashboardStats
};