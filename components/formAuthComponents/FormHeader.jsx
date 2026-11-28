import React from 'react'
import { CardHeader } from '../ui/card'
import Image from 'next/image'

export default function FormHeader() {
  return (
     <CardHeader className={`w-full p-0 rounded-none flex items-center justify-start`}>
              <figure className=' border flex items-center justify-center *:object-cover'>
                     <Image src='/logos/blackLogo.png' alt='blackLogo' height={60} width={124}/>
              </figure>
       </CardHeader>
  )
}
