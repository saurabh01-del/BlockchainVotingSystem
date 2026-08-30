const { supabase } = require("../database/db");

const checkElectionStatus = async () => {
    try {
        const now = new Date().toISOString();

        // Update all active elections whose end_time is in the past
        const { data, error } = await supabase
            .from("elections")
            .update({ is_active: false })
            .eq("is_active", true)
            .lt("end_time", now)
            .select();

        if (error) {
            console.error("Election Scheduler Query Error:", error.message);
            return;
        }

        if (data && data.length > 0) {
            console.log(`✅ ${data.length} expired election(s) closed.`);
        }
    } catch (err) {
        console.error("Election Scheduler Error:", err.message);
    }
};

module.exports = checkElectionStatus;