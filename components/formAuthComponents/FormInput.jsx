import React from 'react'
import { Input } from '../ui/input'

export default function FormInput({placeholder,type,error,...props}) {
  return (
    <>
    <Input type={type} {...props} className='w-full lg:w-1/3 flex grow p-2.5 border-[0.5px] border-foreground/20 rounded-2xl text-foreground/80 placeholder:text-foreground/50 bg-white outline-none text-[14px] placeholder:text-[14px]' placeholder={placeholder} />
    {error && <p className='w-full flex items-center justify-start'>{error}</p>}
    </>
   
  )
}


// ...props It receives everything React Hook Form gives you:
// {...props } passes all of them to your actual <Input>.