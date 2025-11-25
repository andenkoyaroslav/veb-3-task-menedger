import { createClient } from "@supabase/supabase-js";

const projectUrl = "https://rwrlojjgqpckxqtambfx.supabase.co";
const secretKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3cmxvampncXBja3hxdGFtYmZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MjY3NDksImV4cCI6MjA3NDMwMjc0OX0.rVJLtsuiY63sqGjUbXetmNnmKfetfek2IyxKmIj04S0";

export const supabase = createClient(projectUrl, secretKey);
