import { createClient } from '../supabaseServer'
import { apiFetch } from './apiFetch'

///here is the truck that transport the data to the supabase
export async function importCategory() {
       const apiCategories = await apiFetch('products/categories')
       const apiProducts = await apiFetch('products')

       const categories = apiCategories.map((val)=>{
              const relatedProducts = apiProducts.products.filter((r)=>r.category === val.name)

              return({
              name:val.name,
              relavantProducts:relatedProducts.map((rp)=>rp.id),  
       })

       })
       
       const supabase = await createClient()
       
       const {data,error} = await supabase.from('categories').insert(categories).select()

       if(error){
              throw new Error (error.message)
       }

       return data
 
}
