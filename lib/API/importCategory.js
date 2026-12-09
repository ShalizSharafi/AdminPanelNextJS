import { createClient } from '../supabaseServer'
import { apiFetch } from './apiFetch'

///here is the truck that transport the data to the supabase
export async function importCategory() {
       const apiCategories = await apiFetch('products/categories')

       const categories = apiCategories.map((val)=>{
              // const relatedProducts = apiProducts.products.filter((r)=>r.category === val.name)

              return({
              name:val.name,
              relavantproducts:`/admin/categories/${val.slug}/products`,  
       })///it still needs some fixing.

       })
       
       const supabase = await createClient()
       
       const {data,error} = await supabase.from('categories').insert(categories).select()

       if(error){
              throw new Error (error.message)
       }

       return data
 
}
