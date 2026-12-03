import { createClient } from '@supabase/supabase-js'

// Aqui o código lê as chaves secretas que você guardou no arquivo .env
const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_ANON_KEY

// Aqui ele cria a conexão prontinha para você usar no resto do site
export const supabase = createClient(supabaseUrl, supabaseKey)
