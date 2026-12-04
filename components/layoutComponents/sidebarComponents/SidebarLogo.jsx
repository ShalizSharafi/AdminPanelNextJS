import { SidebarHeader } from '@/components/ui/sidebar'
import React from 'react'
import Image from 'next/image'

export default function SidebarLogo({state}) {
  return (
    <SidebarHeader className={`w-full *:border *:border-black h-20  flex items-center justify-start px-5 `}>
       <Image src={state === 'collapsed' ? '': ''} alt='logo' width={state === 'collapsed'? 48 :120} height={48}/>
    </SidebarHeader>
  )
}
