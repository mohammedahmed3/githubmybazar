import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://xqbrezmyxnigfdosaewb.supabase.co'

const supabaseKey =
  import.meta.env.VITE_SUPABASE_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhxYnJlem15eG5pZ2Zkb3NhZXdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3Mjg0NDAsImV4cCI6MjA3NDMwNDQ0MH0.UMVxjkqFa_7qYp319uMnAgWVbiZoUuQVPu4L99EYR9o'

export const supabase = createClient(supabaseUrl, supabaseKey)
