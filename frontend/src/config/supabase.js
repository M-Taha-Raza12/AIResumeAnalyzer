import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gkqytdqsnqaihgbcgmqa.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdrcXl0ZHFzbnFhaWhnYmNnbXFhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5MzUzNjAsImV4cCI6MjA4OTUxMTM2MH0.EAVHd0Ly7cgXnc7Z_A8Hl3kT8JEsMVuEDc0ZlaiuTGM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
