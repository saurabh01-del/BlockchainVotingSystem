const { supabase, formatElection } = require("../database/db");

// Create Election
const createElection = async (req, res) => {
    try {
        const { title, description, startTime, endTime } = req.body;

        if (!title || !startTime || !endTime) {
            return res.status(400).json({
                success: false,
                message: "Title, Start Time, and End Time are required."
            });
        }

        const { data: election, error } = await supabase
            .from("elections")
            .insert([{
                title: title.trim(),
                description: description ? description.trim() : "",
                start_time: new Date(startTime).toISOString(),
                end_time: new Date(endTime).toISOString(),
                is_active: false
            }])
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            success: true,
            message: "Election created successfully.",
            election: formatElection(election)
        });

    } catch (error) {
        console.error("createElection error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Elections
const getAllElections = async (req, res) => {
    try {
        const { data: elections, error } = await supabase
            .from("elections")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        const formatted = (elections || []).map(formatElection);

        res.json({
            success: true,
            total: formatted.length,
            elections: formatted
        });

    } catch (error) {
        console.error("getAllElections error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Active Election
const getActiveElection = async (req, res) => {
    try {
        const { data: election, error } = await supabase
            .from("elections")
            .select("*")
            .eq("is_active", true)
            .maybeSingle();

        if (error) throw error;

        if (!election) {
            return res.status(404).json({
                success: false,
                message: "No active election."
            });
        }

        res.json({
            success: true,
            election: formatElection(election)
        });

    } catch (error) {
        console.error("getActiveElection error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Start Election
const startElection = async (req, res) => {
    try {
        // Stop every active election
        const { error: stopError } = await supabase
            .from("elections")
            .update({ is_active: false })
            .eq("is_active", true);

        if (stopError) throw stopError;

        // Start selected election
        const { data: election, error: startError } = await supabase
            .from("elections")
            .update({ is_active: true })
            .eq("id", req.params.id)
            .select()
            .single();

        if (startError) throw startError;

        if (!election) {
            return res.status(404).json({
                success: false,
                message: "Election not found."
            });
        }

        res.json({
            success: true,
            message: "Election started successfully.",
            election: formatElection(election)
        });

    } catch (error) {
        console.error("startElection error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Stop Election
const stopElection = async (req, res) => {
    try {
        const { data: election, error } = await supabase
            .from("elections")
            .update({ is_active: false })
            .eq("id", req.params.id)
            .select()
            .single();

        if (error) throw error;

        if (!election) {
            return res.status(404).json({
                success: false,
                message: "Election not found."
            });
        }

        res.json({
            success: true,
            message: "Election stopped successfully.",
            election: formatElection(election)
        });

    } catch (error) {
        console.error("stopElection error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Election
const deleteElection = async (req, res) => {
    try {
        const { error } = await supabase
            .from("elections")
            .delete()
            .eq("id", req.params.id);

        if (error) throw error;

        res.json({
            success: true,
            message: "Election deleted successfully."
        });

    } catch (error) {
        console.error("deleteElection error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createElection,
    getAllElections,
    getActiveElection,
    startElection,
    stopElection,
    deleteElection
};