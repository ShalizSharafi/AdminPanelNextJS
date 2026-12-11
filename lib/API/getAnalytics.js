import { createClient } from "../supabaseServer";

export async function getAnalytics() {
       const supabase = await createClient()
       const {data:orders,error} = await supabase.from('orders').select('status,total,date')

       if(error) throw new Error (error.message)
              console.log('ORDERS:', orders)
console.log('ERROR:', error)

// Our accumulator is an object, but Recharts expects an array so we use object.values() to convert to array
       const orderStatus = Object.values(
              orders.reduce((result,order)=>{
                     const status = order.status
                     if(!result[status]){//Check whether that status already exists like result[pending] If this status doesn't exist in our accumulator, create it
                            result[status] = {status,value:0} 
                            result[status].value += 1
                            //after the first order it'll look like { pending: { status: 'pending', value: 0 }}
                     }
                     return result //result is an object, since we initiated a {} for it
              },{})
       )   

       
       return{
              orderStatus,
              orders,
       }
}