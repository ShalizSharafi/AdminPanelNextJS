'use client'
import { Sidebar, SidebarTrigger, useSidebar } from '@/components/ui/sidebar'
import React, { Suspense } from 'react'
import SidebarLogo from './SidebarLogo'
import SidebarMain from './SidebarMain'
import SidebarCustomeTrigger from './SidebarCustomeTrigger'

export default function DashboardSidebar() {
  const {state,isMobile} = useSidebar()
  return (
    <Sidebar collapsible='icon' className={`z-50 border-none ${isMobile ? 'relative ' : 'fixed top-0 left-0 h-full'}`}>
      <SidebarCustomeTrigger/>
      <SidebarLogo state={state}/>
      <Suspense fallback={null}>
        <SidebarMain/>
      </Suspense>
    </Sidebar>
  )
}
