import { createClient } from "../supabaseServer";

export async function getAnalytics() {
       const supabase = await createClient()
       const {data:orders,error} = await supabase.from('orders').select('status,total,date')

       if(error) throw new Error (error.message)

// Our accumulator is an object, but Recharts expects an array so we use object.values() to convert to array
       const orderStatus = Object.values(
              orders.reduce((result,order)=>{
                     const status = order.status
                     if(!result[status]){//Check whether that status already exists like result[pending] If this status doesn't exist in our accumulator, create it
                            result[status] = {status,value:0} 
                            //after the first order it'll look like { pending: { status: 'pending', value: 0 }}
                     }
                     result[status].value += 1
                     return result //result is an object, since we initiated a {} for it
              },{})
       )   


       const revenueByMonth = Object.entries(
              orders.reduce((result,order)=>{
                     if(order.status !== 'completed' && order.status !== 'pending') return result

                     const orderDate = new Date(order.date)
                     const month = `${orderDate.getFullYear()}-${String(orderDate.getMonth()+1).padStart(2,'0')}`

                     if(!result[month]){
                            result[month] = {
                                   date:orderDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
                                   completedRevenue:0,
                                   pendingRevenue:0
                            }
                     }
                     const revenue = Number(order.total) || 0

                     if(order.status === 'completed'){
                            result[month].completedRevenue += revenue
                     }else{
                            result[month].pendingRevenue += revenue
                     }

                     return result

              },{})
       ).sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
.map(([key, value]) => value)
                           

       
       return{
              orderStatus,
              orders,
              revenueByMonth,
       }
}