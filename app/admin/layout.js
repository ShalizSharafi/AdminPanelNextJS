// import React from 'react'
// import { createClient } from '@/lib/supabaseServer'
// import { redirect } from 'next/navigation'
// export default async function AdminLayout({children}) {
//   const supabase = await createClient()
//        const {data :{user}} = await supabase.auth.getUser() //getUser() is a Supabase Auth method .ask Supabase "who is currently logged in?"
//        console.log(user)
//        console.log('ADMIN SERVER USER:', user)
// console.log('ADMIN SERVER ROLE:', user?.user_metadata?.role)
//        if(!user || user.user_metadata.role !== 'admin'){
//               redirect('/welcome')
//        }
//        return children
// }

import React from 'react'

export default function AdminLayout({children}) {
  return children
}