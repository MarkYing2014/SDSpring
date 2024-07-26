import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Please check your .env.local file.')
  throw new Error('Missing Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set.')
}

// Validate the URL
try {
  new URL(supabaseUrl)
} catch (error) {
  console.error('Invalid Supabase URL. Please check your NEXT_PUBLIC_SUPABASE_URL environment variable.')
  throw new Error('Invalid Supabase URL')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
