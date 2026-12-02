import { createBrowserClient } from "@supabase/ssr"


const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supaBasePublishedKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export const supabase = createBrowserClient(
       supabaseUrl,
       supaBasePublishedKey
)

/////So now supabase is the object we'll eventually use for things like:
// supabase.auth.signUp(...)
// supabase.auth.signInWithPassword(...)