'use client'
import { Sidebar, SidebarTrigger, useSidebar } from '@/components/ui/sidebar'
import React from 'react'
import SidebarLogo from './SidebarLogo'
import SidebarMain from './SidebarMain'
import SidebarCustomeTrigger from './SidebarCustomeTrigger'

export default function DashboardSidebar() {
  const {state,isMobile} = useSidebar()
  return (
    <Sidebar collapsible='icon' className={`z-1001 border-none ${isMobile ? 'relative z-1001' : 'fixed top-0 left-0 h-full'}`}>
      <SidebarCustomeTrigger/>
      <SidebarLogo state={state}/>
      <SidebarMain/>
    </Sidebar>
  )
}
