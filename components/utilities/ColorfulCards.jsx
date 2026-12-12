import React from 'react'

export default function ColorfulCards({bgColor,colorfulNumber,colorfulPercentage,colorFulTitle}) {
  return (
    <div className={`w-full p-5 gap-2.5 rounded-xl flex flex-wrap ${bgColor}`} >
       <h4 className='w-full text-blackAwesome font-bold flex items-center  justify-start text-[14px] lg:text-[16px]'>{colorFulTitle}</h4>
       <div className='w-full'>
        <span className='text-sm font-medium'>{colorfulNumber ?? 0}</span>
        {colorfulPercentage && <span className='text-sm font-medium'>{colorfulPercentage}</span>}
       </div>
    </div>
  )
}
