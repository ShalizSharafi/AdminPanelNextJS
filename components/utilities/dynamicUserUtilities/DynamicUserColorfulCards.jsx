import React from 'react'
import ColorfulCards from '../ColorfulCards'

export default function DynamicUserColorfulCards({colorfulNumber,colorfulPercentage}) {
       const items =['Total Sales','Total Earning','Pending Payment']
  {items.map((val)=>{
       return(
              <ColorfulCards key={val} bgColor='bg-white' colorfulNumber={colorfulNumber} colorFulTitle={val} colorfulPercentage={colorfulPercentage}  />
       )
  })}
}
