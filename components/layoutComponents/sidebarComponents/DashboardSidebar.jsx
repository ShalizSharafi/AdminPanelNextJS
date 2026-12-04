'use client'
import { Sidebar, SidebarTrigger, useSidebar } from '@/components/ui/sidebar'
import React from 'react'
import SidebarLogo from './SidebarLogo'
import SidebarMain from './SidebarMain'

export default function DashboardSidebar() {
  const {state} = useSidebar()
  return (
    <Sidebar collapsible='icon'  className='relative'>
      <SidebarTrigger className={`absolute  top-5 right-5 cursor-pointer`}>
      </SidebarTrigger>
      <SidebarLogo state={state}/>
      <SidebarMain/>
    </Sidebar>
  )
}
