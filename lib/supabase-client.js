// lib/supabase-client.js
import { createClient as createSupabaseClient } from '@supabase/supabase-js';

let supabase;

export function createClient() {
  if (!supabase) {
    supabase = createSupabaseClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_ANON_KEY
    );
  }
  return supabase;
}