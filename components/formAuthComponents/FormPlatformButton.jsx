import React from 'react'
import Link from 'next/link'
import { FcGoogle } from 'react-icons/fc'
import { FaFacebook } from 'react-icons/fa'

export default function FormPlatformButton() {
      const platforms = [{name:'Google',href:'#',Icon:FcGoogle},
        {name:'Facebook',href:'#',Icon:FaFacebook}
      ]
  return (
    <ul className='w-full flex gap-5 items-center'>
      {platforms.map(({name,href,Icon})=>{
        return(
          <li key={name} className='formPlatformButtons'><Link className='w-full rounded-[10px] h-full flex items-center justify-center gap-2.5 overflow-hidden' href={href}>
      <Icon size={25}/>
       <span className='text-black font-bold text-[13px] lg:text-[16px]'>{name}</span>
      </Link></li>
        )
      })}
    </ul>
  )
}
