import UsersMainLayout from '@/components/usersLayout/UsersMainLayout'
import React from 'react'
import { createClient } from '@/lib/supabaseServer'
import { connection } from 'next/server'
import { Suspense } from 'react'

async function Users() {
       await connection()
       const supabase = await createClient()
       const {data,error} = await supabase.from('users').select('*').order('name')
       if(error) throw new Error (error.message)
       return(
             <div className='mt-20 w-full min-h-screen bg-pinkAwesome/10 flex flex-wrap p-5 '>
              <UsersMainLayout  users={data}/> 
             </div>
       )
}

export default function page() {
  return (
      <Suspense fallback={<p>loading....</p>}>
         <Users/>
      </Suspense>
    )
}
