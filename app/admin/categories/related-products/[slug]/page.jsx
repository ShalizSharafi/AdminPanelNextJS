import RelatedProductsMainLayout from '@/components/RelatedProductsCategory/RelatedProductsMainLayout'
import { createClient } from '@/lib/supabaseServer'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import React, { Suspense } from 'react'


export async function DynamicRelaventProducts({params}) {
  await connection()
  const {slug} = await params
  const supabase = await createClient()
  const {data:categories,error:categoriesError} = await supabase.from('categories').select('id,name')
  ////now we need to change the category name into a slug since we don't have slug in supabse
  const category = categories.find((item)=>
  item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') === slug
  )
  if(!category) notFound()
  const {data:products,error} = await supabase.from('products').select('id, name, image, brand, price, stock, category_id').eq('category_id',category.id)

  if(error) throw new Error (error.message)
  if(categoriesError) throw new Error (categoriesError.message)

  const productIds = products.map((val)=>val.id)
  const {data:orderItems,error:orderitemsError} = await supabase.from('order_items').select('product_id,quantity,price').in('product_id',productIds)
  if(orderitemsError) throw new Error (orderitemsError.message)
    const stats = {
      totalProducts : orderItems.length,
      totalStock: products.reduce((total,item)=>{
        return total + (item.stock || 0)
      },0),

      totalRevenue: orderItems.reduce((total,o)=>{
        return total + (o.price * o.quantity)
      },0)

    }
  return (
    <div className='mt-20 w-full min-h-screen bg-yellowAwesome/10 flex flex-wrap p-5 '>
      <RelatedProductsMainLayout stats={stats} products={products} categoryName={category.name} />
    </div>
  )
}

export default function page({params}) {
  return (
    <Suspense fallback={<p>is loading ...</p>}>
      <DynamicRelaventProducts params={params}/>
    </Suspense>
  )
}
