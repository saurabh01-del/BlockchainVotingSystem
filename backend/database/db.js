require("dotenv").config();
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error("❌ Missing SUPABASE_URL or SUPABASE_KEY in environment variables.");
}

const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        persistSession: false,
        autoRefreshToken: false
    }
});

// Helper mappers to ensure seamless frontend compatibility (_id, camelCase properties)
const formatStudent = (student) => {
    if (!student) return null;
    return {
        _id: student.id,
        id: student.id,
        name: student.name,
        enrollment: student.enrollment,
        phone: student.phone,
        email: student.email,
        course: student.course || "",
        year: student.year ?? 1,
        hasVoted: Boolean(student.has_voted),
        walletAddress: student.wallet_address || "",
        did: student.did || "",
        otp: student.otp || "",
        otpExpiry: student.otp_expiry,
        createdAt: student.created_at,
        updatedAt: student.updated_at
    };
};

const formatElection = (election) => {
    if (!election) return null;
    return {
        _id: election.id,
        id: election.id,
        title: election.title,
        description: election.description || "",
        startTime: election.start_time,
        endTime: election.end_time,
        isActive: Boolean(election.is_active),
        createdAt: election.created_at,
        updatedAt: election.updated_at
    };
};

const formatCandidate = (candidate) => {
    if (!candidate) return null;
    const formatted = {
        _id: candidate.id,
        id: candidate.id,
        name: candidate.name,
        party: candidate.party,
        symbol: candidate.symbol || "",
        manifesto: candidate.manifesto || "",
        electionId: candidate.election_id,
        votes: candidate.votes ?? 0,
        blockchainId: candidate.blockchain_id ?? 0,
        createdAt: candidate.created_at,
        updatedAt: candidate.updated_at
    };

    if (candidate.elections) {
        formatted.electionId = {
            _id: candidate.elections.id,
            id: candidate.elections.id,
            title: candidate.elections.title
        };
    }

    return formatted;
};

const formatVote = (vote) => {
    if (!vote) return null;
    return {
        _id: vote.id,
        id: vote.id,
        student: vote.student_id,
        studentId: vote.student_id,
        election: vote.election_id,
        electionId: vote.election_id,
        candidate: vote.candidate_id,
        candidateId: vote.candidate_id,
        transactionHash: vote.transaction_hash,
        createdAt: vote.created_at
    };
};

const formatAdmin = (admin) => {
    if (!admin) return null;
    return {
        _id: admin.id,
        id: admin.id,
        username: admin.username,
        password: admin.password,
        createdAt: admin.created_at,
        updatedAt: admin.updated_at
    };
};

module.exports = {
    supabase,
    formatStudent,
    formatElection,
    formatCandidate,
    formatVote,
    formatAdmin
};