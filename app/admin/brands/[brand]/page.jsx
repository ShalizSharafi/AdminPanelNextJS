import BrandLayout from '@/components/brandLayout/BrandLayout'
import { createClient } from '@/lib/supabaseServer'
import { connection } from 'next/server'
import React, { Suspense } from 'react'
import { notFound } from 'next/navigation'

export async function DynamicBrand({params}) {
  await connection()
  const {brand} = await params
  const decodedBrand = decodeURIComponent(brand)
  console.log('DECODED BRAND:', decodedBrand)
  console.log('BRAND VALUE:', JSON.stringify(brand))
  console.log('BRAND FROM URL:', brand)
  const supabase = await createClient()

  const {data:categories,error} = await supabase.from('categories').select('id,name')
  if(error)  throw new Error(error.message)


  const { data: products, error: productsError } = await supabase
  .from('products')
  .select('id, brand, name, category_id, price, stock, image, rating')
  .eq('brand', decodedBrand)

if (productsError) throw new Error(productsError.message)

if (!products || products.length === 0) {
  notFound()
}

const productsId = products.map((item) => item.id)

const productsWithCategory = products.map((product) => {
  const matchedCategory = categories.find((item)=>item.id === product.category_id)
  return{
    ...product,
    category: matchedCategory?.name,
    
  }
})

  const {data:orderItems,error:orderItemsError} = await supabase.from('order_items').select('product_id,quantity,price').in('product_id',productsId)

  if(productsError) throw new Error (productsError.message)
  if(orderItemsError) throw new Error (orderItemsError.message)

    console.log('BRAND FROM URL:', brand)
console.log('PRODUCTS:', products)
console.log('PRODUCT ERROR:', productsError)

    const stats = {
      totalProducts : products.length,
      totalStock: products.reduce((total,item)=>{
        return total + (item.stock || 0)
      },0),

      totalRevenue: orderItems.reduce((total,o)=>{
        return total + (o.price * o.quantity)
      },0)

    }

  return (
    <div className='mt-20 w-full min-h-screen bg-yellowAwesome/10 flex flex-wrap p-5 '>
          <BrandLayout products={productsWithCategory} sectionName={decodedBrand} stats={stats}/>
        </div>
  )
}




export default function page({params}) {
  return (
    <Suspense fallback={<p>is loading...</p>}>
      <DynamicBrand params={params}/>
    </Suspense>
  )
}
