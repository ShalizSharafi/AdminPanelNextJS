import { createClient } from "../supabaseServer";

export async function getAnalytics() {
       const supabase = await createClient()

       const {data:orders,error} = await supabase.from('orders').select('id,customer,user_id,status,total,date')
       if(error) throw new Error (error.message)

       const {data:customers, error:customersError} = await supabase.from('users').select('id')
       if(customersError) throw new Error (customersError.message)

       const {data:categoryItems,error:categoryItemsError} = await supabase.from('order_items').select(`quantity,products!inner(categories!inner(name)),orders!inner(status)`).neq('orders.status', 'cancelled')


       if(categoryItemsError) throw new Error (categoryItemsError.message)


       const {data:productItems,error:productItemsError} = await supabase.from('order_items').select(`
              quantity,
              products!inner(name),
              orders!inner(status)
              `).neq('orders.status','cancelled')
       if(productItemsError) throw new Error(productItemsError.message)

       const {data:products,error:proError} = await supabase.from('products').select('id') 
       if(proError) throw new Error (proError.message)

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

       const topProducts = Object.values(
              productItems.reduce((result,item)=>{
                     const productName = item.products.name

                     if(!result[productName]){
                            result[productName] = {
                                   name:productName,
                                   sold: 0
                            }
                     }

                     result[productName].sold += item.quantity
                     return result
              },{})
       )

       const topCategories = Object.values(
              categoryItems.reduce((result,item)=>{
                     const categoryName = item.products.categories.name

                     if(!result[categoryName]){
                            result[categoryName]={
                                   name:categoryName,
                                   sold : 0
                            }
                     }

                     result[categoryName].sold += item.quantity
                     return result
              },{})
       )

       const salesPerformance = Object.entries(
              orders.reduce((result,item)=>{
                     const orderDate = new Date(item.date)

                     const month = `${orderDate.getFullYear()}-${String(orderDate.getMonth() + 1).padStart(2, '0')}`

                     if(!result[month]){
                            result[month] = {
                                   date:orderDate.toLocaleDateString('en-US', {month: 'short',year: 'numeric',}),
                                   completed:0,
                                   pending:0,
                                   cancelled:0,
                                   completedRevenue:0
                            }
                     }

                     result[month][item.status] += 1
                     if(item.status === 'completed'){
                            result[month].completedRevenue += Number(item.total) || 0
                     }
                     return result

              },{})
       ).sort(([a], [b]) => a.localeCompare(b))
  .map(([month, value]) => ({
    ...value,
    averageOrderValue:
      value.completed > 0
        ? value.completedRevenue / value.completed
        : 0,
  }))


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

              const totalSales = orders.filter((val)=>val.status === 'completed').reduce((total,item)=>{
                     return total + (Number(item.total) || 0)
              },0)


              const totalOrders = orders.length
              const pendingOrders = orders.filter((val)=>
                     val.status === 'pending'
              ).length             

              const cancelledOrders = orders.filter((val)=>val.status === 'cancelled').length
              
              const totalProducts = products.length
              const productsSold = productItems.filter(val=>val.orders.status === 'completed').reduce((total,item)=>{
                     return total + (Number(item.quantity) || 0)
              },0)

              const completedOrders = orders.filter(val=>val.status === 'completed').length
              const averageOrderValue = completedOrders > 0 ? (totalSales / completedOrders).toFixed(4) : 0

              const totalCustomers = customers.length
              const recentOrders = [...orders]
  .sort((a, b) => new Date(b.date) - new Date(a.date))
  .slice(0, 10)
       
       return{
              orderStatus,
              orders,
              revenueByMonth,
              topCategories,
              topProducts,
              salesPerformance,
              totalSales,
              totalOrders,
              pendingOrders,
              cancelledOrders,
              totalProducts,
              productsSold,
              averageOrderValue,
              totalCustomers,
              recentOrders
       }
}