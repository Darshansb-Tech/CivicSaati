import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Missing Supabase environment variables. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (using your sb_publishable_ key) in .env and Vercel.'
  )
}

if (!supabaseKey.startsWith('sb_publishable_') && !supabaseKey.startsWith('eyJ')) {
  throw new Error(
    'Invalid VITE_SUPABASE_ANON_KEY: browser clients must use a public publishable (sb_publishable_...) or anon key, never a secret key.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseKey)
