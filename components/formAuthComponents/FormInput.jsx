import React from 'react'

export default function FormInput({placeholder,value,onChange,type,name}) {
  return (
    <input type={type} name={name} value={value} onChange={onChange} className='w-full lg:w-1/3 flex grow p-1 border border-black rounded-[5px] text-black placeholder:text-foreground bg-white outline-none' placeholder={placeholder}/>
  )
}
