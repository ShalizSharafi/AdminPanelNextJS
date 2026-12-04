import React from 'react'
import { CardHeader } from '../ui/card'
import Image from 'next/image'

export default function FormHeader() {
  return (
     <CardHeader className={`w-full bg-amber-300 p-0 rounded-none flex items-center justify-start`}>
              <figure className='flex items-center justify-center *:object-cover'>
                     <Image src='/logos/logo-narrow.png' alt='logo' height={60} width={120}/>
              </figure>
       </CardHeader>
  )
}
