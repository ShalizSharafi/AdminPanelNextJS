import DynamicUserLayout from '@/components/dynamicUserLayout/DynamicUserLayout'
import React, { Suspense } from 'react'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabaseServer'

export async function DynamicUser({params}) {
  await connection()
  const {id} = await params
  const supabase = await createClient()
  const {data:user, error} = await supabase.from('users').select('*').eq('id',id).single()
  if(error) throw new Error(error.message)


  return (
    <div className='mt-20 w-full min-h-screen bg-pinkAwesome/10 flex flex-wrap p-5 '>
                 <DynamicUserLayout user={user}/>
      </div>
  )
}

export default function page({params}) {
  return (
    <Suspense fallback={<p>is loading...</p>}>
      <DynamicUser params={params}/>
    </Suspense>
  )
}
