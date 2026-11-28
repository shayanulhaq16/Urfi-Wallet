import { createClient } from "@supabase/supabase-js";

const supabaseURL = import.meta.env.VITE_PROJECT_URL;
const supabaseKey = import.meta.env.VITE_PROJECT_KEY;

const supabase = createClient(supabaseURL, supabaseKey);

export default supabase;