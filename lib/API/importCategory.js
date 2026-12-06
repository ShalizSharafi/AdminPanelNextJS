import { categoriesApi } from './categoriesApi'
import { createClient } from '../supabaseServer'

///here is the truck that transport the data to the supabase
export async function importCategory() {
       const apiCategories = await categoriesApi()

       const categories = apiCategories.map((val)=>({
              name:val.name,
              description:null,
              image:null
       }))
       
       const supabase = await createClient()
       
       const {data,error} = await supabase.from('categories').insert(categories).select()

       if(error){
              throw new Error (error.message)
       }

       return data
 
}
