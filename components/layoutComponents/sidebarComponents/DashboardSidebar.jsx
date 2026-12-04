'use client'
import { Sidebar, SidebarTrigger, useSidebar } from '@/components/ui/sidebar'
import React from 'react'
import SidebarLogo from './SidebarLogo'
import SidebarMain from './SidebarMain'
import SidebarCustomeTrigger from './SidebarCustomeTrigger'

export default function DashboardSidebar() {
  const {state} = useSidebar()
  return (
    <Sidebar collapsible='icon'  className='relative border-none'>
      
      <SidebarCustomeTrigger/>
      <SidebarLogo state={state}/>
      <SidebarMain/>
    </Sidebar>
  )
}
