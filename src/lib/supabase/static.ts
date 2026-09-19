import { createClient as createSupabaseClient } from '@supabase/supabase-js'

/**
 * Cookie-less Supabase client for public, read-only data fetching.
 * Because it never touches cookies(), Next.js can statically generate
 * or ISR-cache any page that uses it — no "dynamic server usage" opt-out.
 */
export function createStaticClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder'

  return createSupabaseClient(supabaseUrl, supabaseKey)
}
