require("dotenv").config();
const bcrypt = require("bcryptjs");
const { supabase } = require("./database/db");

const createAdmin = async () => {
    try {
        console.log("Connecting to Supabase...");

        const { data: existingAdmin, error: checkError } = await supabase
            .from("admins")
            .select("*")
            .eq("username", "admin")
            .maybeSingle();

        if (checkError) {
            console.error("❌ Error checking admin table:", checkError.message);
            console.log("💡 Tip: Make sure you ran the SQL script in Supabase SQL editor to create the tables.");
            process.exit(1);
        }

        if (existingAdmin) {
            console.log("✅ Admin already exists.");
            console.log("Username: admin");
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash("admin123", 10);

        const { data: newAdmin, error: insertError } = await supabase
            .from("admins")
            .insert([{
                username: "admin",
                password: hashedPassword
            }])
            .select()
            .single();

        if (insertError) {
            console.error("❌ Failed to create admin:", insertError.message);
            process.exit(1);
        }

        console.log("✅ Admin created successfully in Supabase.");
        console.log("Username: admin");
        console.log("Password: admin123");

        process.exit(0);

    } catch (error) {
        console.error("Unexpected error:", error);
        process.exit(1);
    }
};

createAdmin();