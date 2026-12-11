import React from 'react'

export default function RelatedProductsDetails({stats}) {
       const labels = [
  { label: 'Total Products', key: 'totalProducts' },
  { label: 'Total Revenue', key: 'totalRevenue' },
  { label: 'Total Stock', key: 'totalStock' },
]
       const bgs = ['bg-[#6259a6]','bg-[#216bb5]','bg-[#5b9b4f]']
  return (
    <div className='grid grid-cols-3 w-full gap-5'>
      {labels.map((val,i)=>{
       return(
              <div className={`w-full rounded-2xl flex-wrap *:w-full gap-2.5 p-5 flex-wrap flex  ${bgs[i]}`}>
                     <p className='text-sm capitalize text-white text-xl'>{val.label}</p>
                     <p className='text-md text-white font-medium'>{stats[val.key]}</p>
              </div>
       )
      })}
    </div>
  )
}