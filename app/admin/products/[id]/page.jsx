import DynamicProductsMainLayout from '@/components/dynamicProductsMainLayout/DynamicProductsMainLayout'
import React, { Suspense } from 'react'
import { createClient } from '@/lib/supabaseServer'
import { connection } from 'next/server'

export const metadata = {
  title: 'Dashboard | Hourglass - Product Detail',
}

export  async function DynamicProducts({params}) {
  await connection()
  const {id} = await params
  const supabase = await createClient()
  const {data:product,error} = await supabase.from('products').select(`
  *,
  categories (
    name
  )
`).eq('id',id).single()
  if(error) throw new Error (error.message)
  return (
    <div className="mt-20 w-full min-h-screen bg-blackAwesome/10 flex flex-wrap p-5">
      <DynamicProductsMainLayout
        src={product.image}
        category={product.categories.name}
        brandname={product.brand}
        shortdesc={product.description}
        productname={product.name}
      />
    </div>
  )
}


export default function page({params}) {
  return (
    <Suspense fallback={<p>is loading...</p>}>
      <DynamicProducts params={params}/>
    </Suspense>
  )
}



