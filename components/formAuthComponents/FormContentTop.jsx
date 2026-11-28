import React from 'react'
import { CardContent } from '../ui/card'

export default function FormContentTop() {
  return (
    <CardContent className={`row `}>
       {/* the platforms btns comes here cause they don't chnage  */}
       <div className='w-full flex items-center justify-center'>
              {/* platformbtns */}
       </div>
      {/* the actual form inputs comes here  */}
    </CardContent>
  )
}
