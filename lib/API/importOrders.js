import { createClient } from '../supabaseServer'
import { apiFetch } from './apiFetch'

export default async function importOrders() {
       const apiOrders = await apiFetch('carts')
       const orders = apiOrders.carts.map((val)=>({
              id : val.id,
              user_id:val.userId,
              total:val.total
       }))
     
       const supabase = await createClient()
       const {data,error} = await supabase.from('orders').insert(orders).select()

       if(error) throw new Error (error.message)
              return data
}
