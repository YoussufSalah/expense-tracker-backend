import * as dotenv from "dotenv";
dotenv.config({ quiet: true });

import { createClient } from "@supabase/supabase-js";

let supabase;

const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY; // TEMPORARY
// process.env.STATUS === "dev"
//     ? process.env.SUPABASE_SERVICE_ROLE_KEY
//     : process.env.SUPABASE_ANON_ROLE_KEY;

try {
    const supabaseUrl = process.env.SUPABASE_URL;

    if (!supabaseUrl || !SUPABASE_KEY) {
        console.error("❌ Missing Supabase environment variables:");
        console.error(
            "   SUPABASE_URL:",
            supabaseUrl ? "✅ Set" : "❌ Missing"
        );
        console.error(
            "   SUPABASE_ROLE_KEY:",
            SUPABASE_KEY ? "✅ Set" : "❌ Missing"
        );
        console.error("   Please create a .env file with these variables");
        throw new Error("Supabase environment variables are missing");
    }

    supabase = createClient(supabaseUrl, SUPABASE_KEY);
    console.log("✅ Supabase client initialized successfully");
} catch (err) {
    console.error("❌ Failed to initialize Supabase client:", err.message);
}

export default supabase;
