import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.https://ygszeafbdrhhommcjevq.supabase.co
const supabaseKey = process.env.eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlnc3plYWZiZHJoaG9tbWNqZXZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2MDc0MzgsImV4cCI6MjA4MzE4MzQzOH0.iFfYgxCQR1Zb9vc-srdgIguEHgX_tbMVw1V4C8yrpgY

export const supabase = createClient(supabaseUrl, supabaseKey)