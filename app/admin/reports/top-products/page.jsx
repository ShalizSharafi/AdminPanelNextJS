import React, { Suspense } from 'react'
import { createClient } from '@/lib/supabaseServer'
import TopProductsLayout from '@/components/TopItemsMainLayout/TopProductsLayout'
import { connection } from 'next/server'

export  async function TopProducts() {
    await connection()
       const supabase = await createClient()
       const {data:products,error:productsError} = await supabase.from('products').select('id,name,image,brand,price,stock')
       const {data:orderItems,error} = await supabase.from('order_items').select('product_id,quantity')

       if(error) throw new Error (error.message)
       if(productsError) throw new Error (productsError.message)

       const productSales = orderItems.reduce((result,item)=>{
              result[item.product_id] = (result[item.product_id] || 0) + item.quantity

              return result
       },{}) //Calculate the sales for each product
       //result[item.product_id] means result[1]
       //it calculates from the first id to the last and add em all together

       const topProducts = products
    .map((product) => ({
      ...product,
      quantitySold: productSales[product.id] || 0,
    }))
    .filter((product) => product.quantitySold > 0)
    .sort((a, b) => b.quantitySold - a.quantitySold)
    .slice(0, 10)

    return (
        <div className='mt-20 w-full min-h-screen bg-brandBlue/10 flex flex-wrap p-5 '>
              <TopProductsLayout products={topProducts}/>
        </div>
       
    )
}

export default function page() {
  return (
    <Suspense fallback={<p>Loading top products...</p>}>
      <TopProducts/>
    </Suspense>
  )
}
