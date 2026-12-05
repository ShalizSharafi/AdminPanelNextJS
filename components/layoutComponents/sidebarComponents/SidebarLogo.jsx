import { SidebarHeader } from '@/components/ui/sidebar'
import React from 'react'
import Image from 'next/image'

export default function SidebarLogo({state}) {
  return (
    <SidebarHeader className={`w-full h-20  flex items-center justify-start px-5 `}>
       <Image src={state === 'collapsed' ? '/logos/logosmall.svg': '/logos/logo-green.svg'} alt='logo' width={state === 'collapsed'? 40 :120} height={40}/>
    </SidebarHeader>
  )
}
