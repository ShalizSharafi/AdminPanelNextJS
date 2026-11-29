import React from 'react'
import { CardContent } from '../ui/card'

export default function FormContent({children}) {

  return (
  
     <CardContent className={`w-full flex flex-wrap`}>
      {children}
     </CardContent>

  )
}
