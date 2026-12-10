import React, { Suspense } from 'react'
import DynamicOrderLayout from '@/components/dynamicOrderLayout/DynamicOrderLayout'
import { connection } from 'next/server'
import { createClient } from '@/lib/supabaseServer'

export async function DynamicOrder({params}) {
    await connection()
    const {id} = await params
    const supabse = await createClient()
    const {data:orderItems, error:orderItemsError} = await supabse.from('order_items').select(` *,
    products (
      id,
      name,
      image,
      brand
    )`).eq('order_id',id)
    if(orderItemsError) throw new Error (orderItemsError.message)
    const {data:orders,error} = await supabse.from('orders').select('*').eq('id',id).single()
  if(error) throw new Error (error.message)
    
  return (
    <div className='mt-20 w-full min-h-screen bg-blackAwesome/10 flex flex-wrap p-5 '>
                <DynamicOrderLayout orders={orders} orderItems={orderItems} />
        </div>
  )
}

export default function page({params}) {
  return (
    <Suspense fallback={<p>is loading...</p>}>
      <DynamicOrder params={params}/>
    </Suspense>
  )
}
