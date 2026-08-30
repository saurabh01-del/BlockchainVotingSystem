require("dotenv").config();
const { supabase } = require("./database/db");

async function test() {
    console.log("Connecting to Supabase...");
    const { count, error } = await supabase
        .from("students")
        .select("*", { count: "exact", head: true });

    if (error) {
        console.error("Error querying students:", error.message);
    } else {
        console.log("Students count in Supabase:", count);
    }
    process.exit(0);
}

test();