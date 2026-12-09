import { createClient } from '../supabaseServer'
import { apiFetch } from './apiFetch'

export default async function importUsers() {
       const apiOrders = await apiFetch('carts')
       
       const supabase = await createClient()
       const {data:users,error:usersError} = await supabase.from('users').select('id,name')
       const statuses = ['completed', 'pending', 'cancelled']
       const status = statuses[Math.floor(Math.random()*statuses.length)]

       if(usersError) throw new Error (usersError.message)

       const orders = apiOrders.carts.map((val)=>{
              const user = users.find((p)=>p.id === val.userId)
              
              return(
                     {     
              id: val.id,
              total:val.total,
              userId :val.userId,
              customer:user.name,
              number:val.totalProducts,
              totalNumber:val.totalQuantity,
              date:new Date(
              Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
              status:status,
                     }
              )
       })  

       const {data,error} = await supabase.from('orders').insert(orders).select()

       if(error) throw new Error (error.message)
              return data
}

