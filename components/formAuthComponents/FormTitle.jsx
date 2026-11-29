import React from 'react'
import { CardDescription, CardTitle } from '../ui/card'

export default function FormTitle({title,titleInfo}) {
  return (
    <div className='row  *:w-full *:flex *:items-center *:justify-start row gap-2.5 mt-8 mb-2.5'>
       <CardTitle className={`text-[20px] lg:text-[24px] text-black/90 capitalize font-bold`}>
              {title}   
       </CardTitle>
       <CardDescription className={`text-xs text-muted-foreground lg:text-[14px] font-normal`}>
                {titleInfo}
        </CardDescription>
    </div>
  )
}
