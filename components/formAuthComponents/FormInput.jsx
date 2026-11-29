import React from 'react'
import { Input } from '../ui/input'

export default function FormInput({placeholder,value,onChange,type,name}) {
  return (
    <Input type={type} name={name} value={value} onChange={onChange} className='w-full lg:w-1/3 flex grow p-2.5 border-[0.5px] border-foreground/20 rounded-2xl text-foreground/80 placeholder:text-foreground/50 bg-white outline-none text-[14px] placeholder:text-[14px]' placeholder={placeholder}/>
  )
}


