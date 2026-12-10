import React from 'react'
import ColorfulCards from '../ColorfulCards'

export default function DynamicUserColorfulCards({orders}) {
       const items =['Total Spent','Total Items','Total Orders']
       const backgrounds=['bg-[#f4eee4]','bg-[#ffcad4]','bg-[#afc6d0]']
       const total = orders.reduce((total,item)=>{return total + item.total},0)
       const totalQuantity = orders.reduce((total,item)=>{return total + item.totalnumber},0)
       const orderCount = orders.length
       const values = [total,totalQuantity,orderCount]
       console.log('USER ORDERS:', orders)
     return(
           <div className='grid grid-cols-3 w-full gap-5 p-5'>
           {items.map((val,i)=>{
       return(
              <div className={`w-full p-5 gap-2.5 rounded-xl flex flex-wrap ${backgrounds[i]}`} key={val} >
       <h4 className='w-full text-blackAwesome flex items-center  justify-start text-[14px] lg:text-[16px] font-bold'>{val}</h4>
       <div className='w-full items-center justify-start flex'>
        <span className='w-full'>{values[i]}</span>
       </div>
    </div>
       )
  })}
           </div>
     )
}
