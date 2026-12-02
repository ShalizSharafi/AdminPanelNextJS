import { createClient } from "@supabase/supabase-js/dist/index.cjs";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supaBasePublishedKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export const supabase = createClient(
       supabaseUrl,
       supaBasePublishedKey
)

/////So now supabase is the object we'll eventually use for things like:
// supabase.auth.signUp(...)
// supabase.auth.signInWithPassword(...)