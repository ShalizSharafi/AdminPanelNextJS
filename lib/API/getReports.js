import { createClient } from "../supabaseServer"


export async function getReports(){
       const supabase = await createClient()

       const {data:orders, error:orderError} = await supabase.from('orders').select("*")
       const {data:users, error:userError} = await supabase.from('users').select("*")
       const {data:orderItems, error:orderItemsError} = await supabase.from('order_items').select("*")

       if(orderError) throw new Error (orderError.message)
       if(userError) throw new Error (userError.message)
       if(orderItemsError) throw new Error (orderItemsError.message)

       return{
              orders,
              users,
              orderItems,
       }
}