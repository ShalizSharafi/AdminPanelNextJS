import { SidebarContent, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar'
import React from 'react'
import {LayoutDashboard,ChartNoAxesCombined,Tags,Users,ShoppingCart,Package,Icon} from 'lucide-react'

export default function SidebarMain() {
       const items = ['Dashboard', 'Users', 'Orders', 'Categories','Products','reports']
  return (
    <SidebarContent>
       <SidebarMenu>
            {[LayoutDashboard,Users,ShoppingCart,Tags,Package,ChartNoAxesCombined].map((val,i)=>{
              const Icon = val
              return(
                     <SidebarMenuItem className={`w-full flex *:border *:border-black items-center gap-2.5 cursor-pointer duration-400`} key={i}>
                            <Icon className='w-10 h-10 flex items-center justify-center'/>
                            <SidebarMenuButton className={`text-black font-normal text-[16px]`}>
                            {items[i]}
                            </SidebarMenuButton>
                     </SidebarMenuItem>
              )
            })}
       </SidebarMenu>
    </SidebarContent>
  )
}

  

