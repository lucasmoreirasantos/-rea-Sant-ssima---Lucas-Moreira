
import { createClient } from '@supabase/supabase-js';
import { Database } from '../types';

// --- USER CUSTOMIZATION ---
// IMPORTANT: The credentials below are for a public Supabase example project.
// You MUST replace them with your own project's URL and Anon Key to use your own database.
// You can find these in your Supabase project's settings under "API".
// It's highly recommended to store these in environment variables for security.
const supabaseUrl = 'https://gaezmgbdeuwkvamqvakp.supabase.co'; // REPLACE with your Supabase project URL
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdhZXptZ2JkZXV3a3ZhbXF2YWtwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMwODA5NjksImV4cCI6MjA3ODY1Njk2OX0.1fTAgqDRGZudxEF0jiNDe1JFF8duUBzDMl43_No1gXA'; // REPLACE with your Supabase anon key

// This warning helps developers remember to change the credentials.
if (supabaseUrl === 'https://gaezmgbdeuwkvamqvakp.supabase.co') {
  console.warn(
    "WARNING: You are using placeholder Supabase credentials. " +
    "Please replace them with your own project's credentials in `services/supabase.ts` to connect to your database."
  );
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);