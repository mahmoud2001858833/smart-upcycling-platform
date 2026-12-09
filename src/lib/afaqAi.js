/**
 * مُدام's AI runs on آفاق العلم (www.afaqalilm.com): its main Supabase project hosts the AI
 * functions and pays for them with its own keys. مُدام keeps its own project for accounts and data.
 * These are public values (project URL + anon key), safe in the browser; no AI key ever is.
 */
export const AFAQ_SUPABASE_URL = 'https://esifpjjehdnpkhyilctv.supabase.co';
export const AFAQ_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzaWZwamplaGRucGtoeWlsY3R2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDUxNzQ5NDYsImV4cCI6MjA2MDc1MDk0Nn0.xfaLcyAgvZx2yKsNAdf94cuNZQfXPGQcAYb1xiSYI7k';
/** مُدام's own AI gateway (ideate / develop / image / chat / impact / status) on آفاق العلم. */
export const AFAQ_MUDAM_GATEWAY = `${AFAQ_SUPABASE_URL}/functions/v1/platform-ai/mudam`;
