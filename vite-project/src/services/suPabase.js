import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://okbtrzpjuntericttpns.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9rYnRyenBqdW50ZXJpY3R0cG5zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2NDQ1MTksImV4cCI6MjA5MDIyMDUxOX0.ymtAOPWtToZAmnktIHA6D0ITFgDIlldiD7DJ9oyVPrQ";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
