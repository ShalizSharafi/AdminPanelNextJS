import { SidebarHeader } from '@/components/ui/sidebar'
import React from 'react'
import Image from 'next/image'

export default function SidebarLogo({state}) {
  return (
    <SidebarHeader className={`w-full  h-20 border flex items-center justify-start px-5 `}>
       <Image src={state === 'collapsed' ? '/logos/logo.png': '/logos/logo-narrow.png'} alt='logo' width={state === 'collapsed'? 48 :120} height={48}/>
    </SidebarHeader>
  )
}
