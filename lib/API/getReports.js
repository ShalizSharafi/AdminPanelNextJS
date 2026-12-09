import { createClient } from "../supabaseServer"


export async function getReports(){
       const supabase = await createClient()

       const {data:orders, error:orderError} = await supabase.from('orders').select("*")
       const {data:users, error:userError} = await supabase.from('users').select("*")
       const {data:orderItems, error:orderItemsError} = await supabase.from('order_items').select("*")

       if(orderError) throw new Error (orderError.message)
       if(userError) throw new Error (userError.message)
       if(orderItemsError) throw new Error (orderItemsError.message)
       
              //note that we're filling the reports table based on the data we've already inserted into supabase tables

       const reports = orders.map((val)=>{
              const user = users.find((u)=>u.id === val.user_id)
              const eachOrder = orderItems.filter((o)=>o.order_id === val.id) //filter returns all matching but find returns the firts match and fiter returns an array not object so we cannot say eachorder.quantity
              
              const totalItems= eachOrder.reduce((total,item)=>{
                     return total + item.quantity // it adds each item quantity to the total and creates the totalItems
              },0) // the initial value is 0

              return({
                     id:val.id,
                     customer:user.name,
                     amount: val.total,
                     tax: val.total * (0.1),
                     items: totalItems,
                     status: null,
                     created_at:null,
              }) 
       }) 

       return reports
}