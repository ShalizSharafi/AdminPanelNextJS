import { apiFetch } from './apiFetch'
import { createClient } from '../supabaseServer'

export default async function importProducts() {
       const apiProducts = await apiFetch('products?limit=0')
       
       const supabase = await createClient()

       const {data : categories, error:categoryError} = await supabase.from('categories').select('id, name') //select id,name from categories.
       if(categoryError) throw new Error (categoryError.message)

       const products = apiProducts.products.map((val)=>{//map goes through all products and create a new array
             const category = categories.find((c)=> c.name.toLowerCase().replace(/\s+/g, '-') === val.category) //er're basically saying the "category name inside categories table we just created above , we're matching the name with the api category property"
             //find gives the object {id:123, name:'beauty'}
        if(!category) throw new Error (`No category match for"${val.category}`)

               return ({
      id: val.id,
      name: val.title,
      price: val.price,
      stock: val.stock,
      category_id: category.id,
      image: val.thumbnail,
      description:val.description,
      rating:val.rating,
      brand:val.brand,
    })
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
