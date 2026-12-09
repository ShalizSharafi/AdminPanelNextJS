import { apiFetch } from "./apiFetch";
import { createClient } from "../supabaseServer";

export async function importOrderitems() {
       const apiOrders = await apiFetch('carts')

       const orderItems = apiOrders.carts.flatMap((order)=>
       order.products.map((val)=>({
              order_id : order.id,
              product_id :val.id,
              quantity:val.quantity,
              price:val.price,
              title:val.title,
              image:val.thumbnail,
       }))
       )
       
       const supabase = await createClient()
       const {data,error} = await supabase.from('order_items').insert(orderItems).select()

       if(error) throw new Error (error.message)
              return data
       
}