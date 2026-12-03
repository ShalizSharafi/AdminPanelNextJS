import { Sidebar, SidebarTrigger } from '@/components/ui/sidebar'
import React from 'react'

export default function DashboardSidebar() {
  return (
    <Sidebar collapsible='icon'  className='relative'>
      <SidebarTrigger className={`absolute  top-5 right-5 cursor-pointer`}>
      </SidebarTrigger>
    </Sidebar>
  )
}
