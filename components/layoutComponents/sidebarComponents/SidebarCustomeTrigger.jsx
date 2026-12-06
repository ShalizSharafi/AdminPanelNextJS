import { useSidebar } from '@/components/ui/sidebar'
import { ArrowRightCircleIcon } from 'lucide-react'
import React from 'react'

export default function SidebarCustomeTrigger() {
       const {toggleSidebar} = useSidebar()
  return (
    <div className='w-10 h-10 absolute rounded-full *:text-[#495057] bg-white top-5 -right-2.5 z-11 flex items-center hover:scale-95 duration-400 hover:bg-[#EFF8F2] justify-center border-[0.25px] border-blackAwesome/20'>
       <ArrowRightCircleIcon className='font-light text-blackAwesome cursor-pointer ' onClick={toggleSidebar} strokeWidth={1.5} />
    </div>
  )
}
