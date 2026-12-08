import { Avatar } from '@base-ui/react'
import { createClient } from '../supabaseServer'
import { apiFetch } from './apiFetch'

export default async function importUsers() {
       const apiUsers = await apiFetch('users')

       const users = apiUsers.users.map((val)=>({
              name: `${val.firstName} ${val.lastName}`,
              email: val.email,
              avatar : val.image,
       }))
       const supabase = await createClient()

       const {data,error} = await supabase.from('users').insert(users).select()
       
       if(error){
              throw new Error (error.message)
       }

  return data
}
