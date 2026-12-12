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
    const {data:orderItems,error:orderItemsError} = await supabase.from('order_items').select(`quantity,price,orders(
  user_id)`).eq('product_id',id)
  if(orderItemsError) throw new Error (orderItemsError.message)

    const orderHistory = [
      {
        times_ordered : orderItems.length,

        total_revenue : orderItems.reduce((total,item)=>{
          return total + (Number(item.price) * Number(item.quantity))
        },0),

        customers: new Set(
          orderItems.map((item)=>item.orders?.user_id).filter(Boolean)
        ).size
      },
    ]
//size of the new Set
//filter boolean removes falsey values
//by Set we're removing the duplicates
  return (
    <div className="mt-20 w-full min-h-screen bg-blackAwesome/10 flex flex-wrap p-5">
      <DynamicProductsMainLayout
        src={product.image}
        category={product.categories.name}
        brandname={product.brand}
        shortdesc={product.description}
        productname={product.name}
        orderHistory={orderHistory}
        price={product?.price}
        stock={product?.stock}
        rating={product?.rating}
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



