import { createClient } from '../supabaseServer'
import { apiFetch } from './apiFetch'

export default async function importUsers() {
       const apiUsers = await apiFetch('users')

       const users = apiUsers.users.map((val)=>{
              const address = val.address
              return ({
              name: `${val.firstName} ${val.lastName}`,
              email: val.email,
              gender:val.gender,
              avatar : val.image,
              street: address.address ,
              city:address.city ,
              state: address.state,
              country: address.country,
              postal_code:address.postalCode,
              phone:val.phone,
              })
       })
       const supabase = await createClient()

       const {data,error} = await supabase.from('users') .upsert(users, {
      onConflict: 'email',
      ignoreDuplicates: true,
    }).select()
       
       if(error){
              throw new Error (error.message)
       }

  return data
}

