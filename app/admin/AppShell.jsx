
import DashboardHeader from '@/components/layoutComponents/headerComponents/DashboardHeader'
import DashboardSidebar from '@/components/layoutComponents/sidebarComponents/DashboardSidebar'
import { SidebarProvider } from '@/components/ui/sidebar'
// import { useEffect } from 'react'

export default function AppShell({children}) {
  

  return (

     <SidebarProvider style={{'--sidebar-width' :'25vw', '--sidebar-width-icon' :'8.33vw'}}>
      <DashboardSidebar />
      <div className='flex-1  min-w-0'>
        <DashboardHeader/>
        <main>
          {children}
        </main>
        {/* footer */}
      </div>
    </SidebarProvider>

  )
}
