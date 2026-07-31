import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL || "https://placeholder-project.supabase.co";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder-service-role-key";

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn("[SUPABASE API CONFIG] ⚠️ Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables. Utilizing fallback placeholder client.");
}

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;