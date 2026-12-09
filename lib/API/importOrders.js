import { createClient } from '../supabaseServer'
import { apiFetch } from './apiFetch'

export default async function importOrders() {
       const apiOrders = await apiFetch('carts')
       const apiUsers = await apiFetch('users')
       
       const supabase = await createClient()
       const {data:users,error:usersError} = await supabase.from('users').select('id,name,email')

       if(usersError) throw new Error (usersError.message)
       const statuses = ['completed', 'pending', 'cancelled']

       const orders = apiOrders.carts.map((val)=>{
             
              const status = statuses[Math.floor(Math.random()*statuses.length)]
              const apiUser = apiUsers.users.find((u)=>u.id === val.userId)
              const user = users.find((p)=>p.email === apiUser.email)
              
              return(
                     {     
              id:val.id,
              total:val.total,
              user_id :user.id,
              customer:user.name,
              number:val.totalProducts,
              totalnumber:val.totalQuantity,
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

