'use client'
import React from 'react'
import ColorfulCards from '../utilities/ColorfulCards'
import { useSidebar } from '../ui/sidebar'

export default function DashboardTop({colorfulNumber,colorfulPercentage,metrics}) {
       const {state} = useSidebar() 
        const cards = [
    { title: 'Total Sales', number: metrics.totalSales, color: 'bg-colorfulLightGreen' },
    { title: 'Total Orders', number: metrics.totalOrders, color: 'bg-colorfulYellow' },
    { title: 'Total Customers', number: metrics.totalCustomers, color: 'bg-colorfulRed' },
    { title: 'Pending Orders', number: metrics.pendingOrders, color: 'bg-colorfulPink' },
    { title: 'Cancelled Orders', number: metrics.cancelledOrders, color: 'bg-colorful-purple-blue' },
    { title: 'Total Products', number: metrics.totalProducts, color: 'bg-colorfulOrange' },
    { title: 'Products Sold', number: metrics.productsSold, color: 'bg-colorfulGreen' },
    { title: 'Average Order Value', number: metrics.averageOrderValue, color: 'bg-colorfulBlue' },
  ]
  return (
    <div className={`w-full gap-5 grid grid-cols-2   ${state === 'collapsed' ? 'lg:grid-cols-5' :'lg:grid-cols-4'}`}>
    
       {cards.map((val,i)=>{
        return(
              <ColorfulCards colorFulTitle={val.title} colorfulNumber={val.number} bgColor={val.color} key={i}/>
       )
       })}

    </div>
  )
}

