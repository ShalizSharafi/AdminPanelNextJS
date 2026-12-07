

///here we fetch the data
export async function apiFetch(endpoint) {
       const res = await fetch(`https://dummyjson.com/products/${endpoint}`)
       if(!res.ok) throw new Error(`HTTPS${res.status}`)
       const data = await res.json()
       return data 
}
