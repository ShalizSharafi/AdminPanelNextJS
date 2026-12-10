import React from 'react'
import Link from 'next/link'

export default function TopProductsImages({products}) {
  return (
    <div className='grid grid-cols-3 gap-5 lg:grid-cols-5 w-full'>
       {products.map((val)=>{
              return(
                     <figure key={val} className='w-full shadow-md shadow-blackAwesome/20 rounded-2xl hover:scale-95 duration-400 cursor-pointer p-1'>
                            <Link className='flex w-full h-full flex-wrap items-center' href={`/admin/products/products/id`}>
                             <img src={val.image} alt={val.name} className='w-full  object-contain h-26'/>
                             <figcaption className=' flex items-center justify-center  text-center w-full text-blackAwesome/80 mt-2 font-bold text-xs'>
                            {val.name}
                             </figcaption>
                            </Link>
                     </figure>
              )
       })}
    </div>
  )
}
