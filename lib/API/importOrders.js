import { createClient } from '../supabaseServer'
import { apiFetch } from './apiFetch'

export default async function importUsers() {
       const apiUsers = await apiFetch('users')
       const apiOrders = await apiFetch('carts')
       
       const supabase = await createClient()
       const {data :users, error:userError} = await supabase.from('users').select('id,email')

       if(userError) throw new Error (userError.message)

       const orders = apiOrders.carts.map((val)=>{
              const apiuser = apiUsers.users.find((p)=>p.id === val.userId)

              const user = users.find((u)=>u.email === apiuser.email)

                console.log('API USER:', apiuser)
  console.log('SUPABASE USER:', user)
  console.log('ORDER USER ID:', user?.id)

              return {
              id: val.id,
              user_id: user.id,
              total: val.total,
       }
       })  

       const {data,error} = await supabase.from('orders').insert(orders).select()

       if(error) throw new Error (error.message)
              return data
}

