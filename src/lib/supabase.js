import { createClient } from '@supabase/supabase-js';

// Note: Supabase URL and publishable key are designed for public client-side use;
// all customer data is strictly protected by PostgreSQL Row Level Security (RLS).
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL?.trim() ||
  'https://cuveeisunayjjffkgmsr.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ||
  'sb_publishable_tZhlLVJnTCDBVTZlFFMMOQ_dTiuSdMC';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;
