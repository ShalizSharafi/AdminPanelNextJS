

///here we fetch the data
export async function categoriesApi() {
       const res = await fetch('https://dummyjson.com/products/categories')
       if(!res.ok) throw new Error(`HTTPS${res.status}`)
       const data = await res.json()
       return data 
}
