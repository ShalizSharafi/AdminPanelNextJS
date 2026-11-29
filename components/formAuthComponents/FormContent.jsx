import React from 'react'
import { CardContent } from '../ui/card'

export default function FormContent({children}) {

  return (
  
     <CardContent className={`w-full flex p-0 gap-5 flex-wrap`}>
      {children}
     </CardContent>

  )
}
