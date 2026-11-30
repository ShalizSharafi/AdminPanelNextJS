import React from 'react'
import { CardFooter } from '../ui/card'
import Link from 'next/link'

export default function FormFooter({text,option,href}) {
  return (
   <CardFooter className={`w-full flex items-center justify-center border-none gap-2.5 text-text-darkGray `}>
       {text} <Link href={href} className='text-brandGreen font-bold capitalize'>{option}</Link>
   </CardFooter>
  )
}
