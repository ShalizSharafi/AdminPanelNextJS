import React from 'react'
import { Menu } from 'lucide-react'
import { useSidebar } from '@/components/ui/sidebar'

export default function Hamburger() {
       const {toggleSidebar} = useSidebar()
  return (
    <div className='w-8 cursor-pointer h-8 flex items-center justify-center'>
       <Menu onClick={toggleSidebar} strokeWidth={1.5} />
    </div>
  )
}
