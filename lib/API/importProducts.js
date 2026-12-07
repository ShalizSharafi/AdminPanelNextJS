import { apiFetch } from './apiFetch'
import { createClient } from '../supabaseServer'

export default async function importProducts() {
       const apiProducts = await apiFetch('products')
       
       const supabase = await createClient()

       const {data : categories, error:categoryError} = await supabase.from('categories').select('id, name') //select id,name from categories.
       if(categoryError) throw new Error (categoryError.message)

       const products = apiProducts.products.map((val)=>{//map goes through all products and create a new array
             const category = categories.find((c)=> c.name === val.category) //er're basically saying the "category name inside categories table we just created above , we're matching the name with the api category property"
             //find gives the object {id:123, name:'beauty'}

               return {
      id: val.id,
      title: val.title,
      price: val.price,
      stock: val.stock,
      category_id: category.id,
      thumbnail: val.thumbnail,
    }
       })
         const { data, error } = await supabase
    .from('products')
    .insert(products)
    .select()

  if (error) {
    throw new Error(error.message)
  }

  return data
       
}
