import React from 'react'
import Link from 'next/link'

export default function TopProductsImages({products}) {
  return (
    <div className='grid grid-cols-3 lg:grid-cols-4 w-full'>
       {products.map((val)=>{
              return(
                     <figure key={val} className='w-full flex items-center justify-center rounded-2xl hover:scale-95 duration-400 cursor-pointer'>
                            <Link href={`/admin/products/products/id`}>
                             <img src={val.image} alt={val.name} className='w-28 h-28 object-contain'
            />
                             <figcaption className='text-center text-blackAwesome/80 mt-2 font-bold'>
                            {val.name}
                             </figcaption>
                            </Link>
                     </figure>
              )
       })}
    </div>
  )
}
