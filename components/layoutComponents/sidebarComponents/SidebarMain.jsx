import { SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator } from '@/components/ui/sidebar'
import React from 'react'
import {LayoutDashboard,ChartNoAxesCombined,Tags,Users,ShoppingCart,Package,Icon} from 'lucide-react'

export default function SidebarMain() {
       const items = ['Manage Dashboard', 'Manage Users', 'Manage Orders', 'Manage Categories','Manage Products','Manage Reports']
       const lables =['Dashboard','Users','Orders','Categories','Products','Reports']
  return (
    <SidebarContent>
      <SidebarGroup>
            {[LayoutDashboard,Users,ShoppingCart,Tags,Package,ChartNoAxesCombined].map((val,i)=>{
              const Icon = val
              return(
                     <React.Fragment key={i}>
                     <SidebarGroupLabel>{lables[i]}</SidebarGroupLabel>
                     <SidebarMenu className={`duration-400 transition-all hover:bg-gray-200 ${Icon === LayoutDashboard ? 'hover:bg-[#CAF8E4] ' : 'hover:bg-gray-200 '}`}>
                            <SidebarMenuItem className={` bg-inherit w-full flex  items-center gap-2.5 cursor-pointer duration-400 ${Icon === LayoutDashboard ? 'text-[#088178] ' : 'text-[#495057] '} `}>
                            <Icon className='w-5 h-5 flex items-center justify-center'/>
                            <SidebarMenuButton className={`  text-black font-normal text-[16px] ` }>
                            {items[i]}
                            </SidebarMenuButton>
                     </SidebarMenuItem>
                     </SidebarMenu>
                     <SidebarSeparator className={`my-1.5`}/>
                     </React.Fragment>
              )
            })}
      </SidebarGroup>
    </SidebarContent>
  )
}



