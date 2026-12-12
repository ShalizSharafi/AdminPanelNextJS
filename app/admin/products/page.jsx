import React from 'react'
import { createClient } from '@/lib/supabaseServer'
import { connection } from 'next/server'
import { Suspense } from 'react'
import ProductsMainLayout from '@/components/productsLayout/ProductsMainLayout'
import { getAnalytics } from '@/lib/API/getAnalytics'

async function Products() {
       await connection()
       const {topCategories,topProducts} = await getAnalytics()
       const supabase = await createClient()
       const {data,error} = await supabase.from('products').select('*').order('name')
       if(error) throw new Error (error.message)
       return(
             <div className='mt-20 w-full min-h-screen bg-brandBlue/10 flex flex-wrap p-5 '>
              <ProductsMainLayout topProducts={topProducts} topCategories={topCategories} products={data}/> 
             </div>
       )
}

export default function page() {
  return (
      <Suspense fallback={<p>loading....</p>}>
         <Products/>
      </Suspense>
    )
}
