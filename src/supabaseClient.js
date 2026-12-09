import { createClient } from '@supabase/supabase-js';
import { althrowCookieStorage } from './lib/althrowAuth.js';

// ذروة العلم's main project: the same accounts as afaqalilm.com and its other platforms.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://esifpjjehdnpkhyilctv.supabase.co';
// public anon key (safe in the browser; row-level security protects the data)
export const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzaWZwamplaGRucGtoeWlsY3R2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDUxNzQ5NDYsImV4cCI6MjA2MDc1MDk0Nn0.xfaLcyAgvZx2yKsNAdf94cuNZQfXPGQcAYb1xiSYI7k';

// One login: on *.afaqalilm.com the session lives in a .afaqalilm.com cookie (see lib/althrowAuth.js)
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { storage: althrowCookieStorage(), persistSession: true, autoRefreshToken: true }
});
