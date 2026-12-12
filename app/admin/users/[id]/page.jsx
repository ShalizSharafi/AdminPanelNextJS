import DynamicUserLayout from '@/components/dynamicUserLayout/DynamicUserLayout'
import React, { Suspense } from 'react'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabaseServer'

export async function DynamicUser({params}) {
  await connection()
  const {id} = await params
  console.log('USER ID:', id)
  const supabase = await createClient()
  const {data:user, error} = await supabase.from('users').select('*').eq('id',id).single()
  const {data:orders,error:orderError} = await supabase.from('orders').select('*').eq('user_id',id)
  if(orderError) throw new Error (orderError.message)
  if(error) throw new Error(error.message)

    const orderCount = orders.length
  return (
    <div className='mt-20 w-full min-h-screen bg-pinkAwesome/10 flex flex-wrap p-5 '>
                 <DynamicUserLayout orders={orders} orderCount={orderCount} user={user}/>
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
