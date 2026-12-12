'use client'
import React from 'react'
import ColorfulCards from '../utilities/ColorfulCards'
import { useSidebar } from '../ui/sidebar'

export default function DashboardTop({colorfulNumber,colorfulPercentage}) {
       const {state} = useSidebar() 
       const colorfulTitle =['Total Sales','Total Orders','Total Customers','Pending Orders','Cancelled Orders','Total Products','Products Sold','Average Order Value']
  return (
    <div className={`w-full gap-5 grid grid-cols-2   ${state === 'collapsed' ? 'lg:grid-cols-5' :'lg:grid-cols-4'}`}>
      {['bg-colorfulLightGreen','bg-colorfulYellow','bg-colorfulRed','bg-colorfulPink','bg-colorful-purple-blue','bg-colorfulOrange','bg-colorfulGreen','bg-colorfulBlue'].map((val,i)=>{
       return(
              <ColorfulCards colorFulTitle={colorfulTitle[i]} colorfulPercentage={colorfulPercentage} colorfulNumber={colorfulNumber} bgColor={val} key={i}/>
       )
      })}
    </div>
  )
}
