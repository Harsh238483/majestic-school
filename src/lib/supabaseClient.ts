// Supabase client initialization
// Uses the user's provided URL and anon key
import { createClient } from '@supabase/supabase-js'

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? 'https://reperbxluizzhzodphik.supabase.co'
export const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJlcGVyYnhsdWl6emh6b2RwaGlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkyMjk4MzgsImV4cCI6MjA3NDgwNTgzOH0.FM9kWpts-vfdCS27F9FS-A2HqZEDQmxWKIJjuTuoQr4'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false
  },
  global: {
    fetch: (input: RequestInfo, init?: RequestInit) => fetch(input, { ...init, cache: 'no-store' })
  }
})
