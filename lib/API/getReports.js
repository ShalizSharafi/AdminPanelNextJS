import { createClient } from "../supabaseServer"


export async function getReports(){
       const supabase = await createClient()

       const {data:orders, error:orderError} = await supabase.from('orders').select("*")
       const {data:users, error:userError} = await supabase.from('users').select("*")
       const {data:orderItems, error:orderItemsError} = await supabase.from('order_items').select("*")
       const {data:products,error:productsError} = await supabase.from('products').select('id,name')

       if(productsError) throw new Error (productsError.message)
       if(orderError) throw new Error (orderError.message)
       if(userError) throw new Error (userError.message)
       if(orderItemsError) throw new Error (orderItemsError.message)
       
              //note that we're filling the reports table based on the data we've already inserted into supabase tables
       

              // const eachOrder = orderItems.filter((o)=>o.order_id === val.id) //filter returns all matching but find returns the firts match and fiter returns an array not object so we cannot say eachorder.quantity
              
              // const totalItems= eachOrder.reduce((total,item)=>{
              //        return total + item.quantity // it adds each item quantity to the total and creates the totalItems
              // },0) // the initial value is 0

              const totalSold = orderItems.reduce((total,item)=>{
                     return total + item.quantity
              },0)

              const TotalRevenue = orders.reduce((total,item)=>{
                     return total + item.total
              },0)

              const totalOrders = orders.length

              const totalCustomers = users.length
              const cancelled = orders.filter((o)=>o.status === 'cancelled')
              const completed = orders.filter((o)=>o.status === 'completed')
              const pending = orders.filter((o)=>o.status === 'pending')

              const productSales = orderItems.reduce((result,item)=>{
                     result[item.product_id] = (result[item.product_id] || 0) + item.quantity
                     return result
              },{})

              const topProducts = Object.entries(productSales).sort((a,b)=>b[1] - a[1]).slice(0,5) //[productId, quantitySold]

              const reports = {
                     Total_Revenue:TotalRevenue,
                     Total_Orders: totalOrders,
                     TotalProductsSold:totalSold,
                     AverageOrderValue: totalOrders ? (TotalRevenue/totalOrders).toFixed(4): 0 ,
                     TotalCustomers:totalCustomers,
                     Completed_Orders:completed.length,
                     Pending_Orders:pending.length,
                     Cancelled_Orders:cancelled.length,
                     Top_Products: topProducts.map((val)=>{
                            const product = products.find((p)=>p.id === Number(val[0]))

                            return({
                                   name:product.name,
                                   quantity:val[1]
                            })
                     }),
              
              }
              return reports
              
              
}