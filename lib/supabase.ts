import { createClient } from '@supabase/supabase-js'

// Server-only client. Every importer of this file is an API route, so the service key never reaches the browser.
// The admin routes are protected by middleware.ts (signed admin session cookie).
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!serviceKey) {
  console.warn('[supabase] SUPABASE_SERVICE_ROLE_KEY is not set, falling back to the anon key. Admin data will stop loading once the GTC tables are locked down.')
}

export const supabase = createClient(supabaseUrl, serviceKey || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
  auth: { persistSession: false, autoRefreshToken: false },
})

// Database types
export interface BookingSubmission {
  id?: string
  name: string
  company?: string | null
  email: string
  phone: string
  fleet_size: string
  goals?: string[]
  preferred_date?: string | null
  preferred_time: string
  message?: string | null
  created_at?: string
}

export interface WebsiteSignup {
  id?: string
  company_name: string
  contact_name: string
  email: string
  phone: string
  current_website?: string
  notes?: string
  created_at?: string
}
