import React from 'react'
import { createClient } from '@/lib/supabaseServer'
import { connection } from 'next/server'
import { Suspense } from 'react'
import OrdersMainLayout from '@/components/ordersLayout/OrdersMainLayout'
import { getAnalytics } from '@/lib/API/getAnalytics'

async function Orders() {
       await connection()
       const supabase = await createClient()
       const {orderStatus,revenueByMonth} = await getAnalytics()
       const {data,error} = await supabase.from('orders').select('*').order('total')
       if(error) throw new Error (error.message)
       return(
             <div className='mt-20 w-full min-h-screen bg-blackAwesome/10 flex flex-wrap p-5 '>
              <OrdersMainLayout revenueByMonth={revenueByMonth} orderStatus={orderStatus} orders={data}/> 
             </div>
       )
}

export default function page() {
  return (
      <Suspense fallback={<p>loading....</p>}>
         <Orders/>
      </Suspense>
    )
}
