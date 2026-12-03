'use client'
import React, { useState } from 'react'
import DashboardHeader from '@/components/layoutComponents/headerComponents/DashboardHeader'
import DashboardSidebar from '@/components/layoutComponents/sidebarComponents/DashboardSidebar'
import { SidebarProvider } from '@/components/ui/sidebar'
// import { useEffect } from 'react'

export default function AppShell({children}) {
  // const [scrolled,setScrolled] = useState(false)

//   useEffect(()=>{
//     const handleScroll = ()=>setScrolled(scrollY > 80)
//     addEventListener('scroll',handleScroll)
//     return () => removeEventListener('scroll',handleScroll)
//   },[scrolled])

  return (
    <SidebarProvider style={{'--sidebar-width' :'25vw', '--sidebar-width-icon' :'8.33vw'}}>
      <DashboardSidebar/>
      <div>
        <DashboardHeader/>
        <main>
          {children}
        </main>
        {/* footer */}
      </div>
    </SidebarProvider>
  )
}
