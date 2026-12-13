import { SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator } from '@/components/ui/sidebar'
import React from 'react'
import {LayoutDashboard,ChartNoAxesCombined,Tags,Users,ShoppingCart,Package,Icon} from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function SidebarMain() {
       const pathname = usePathname()
       const items = ['Manage Dashboard', 'Manage Users', 'Manage Orders', 'Manage Categories','Manage Products','Manage Reports']
       const lables =['Dashboard','Users','Orders','Categories','Products','Reports']
       const colors = ['text-brandGreen','text-pinkAwesome','text-blackAwesome','text-yellowAwesome','text-blueAwesome','text-greenAwesome']
       const routes = [ '/admin','/admin/users','/admin/orders','/admin/categories','/admin/products','/admin/reports']
  return (
    <SidebarContent>
      <SidebarGroup>
            {[LayoutDashboard,Users,ShoppingCart,Tags,Package,ChartNoAxesCombined].map((val,i)=>{
              const Icon = val
              return(
                     <React.Fragment key={i}>
                     <SidebarGroupLabel className={`text-[#919eab]`}>{lables[i]}</SidebarGroupLabel>
                     <SidebarMenu className={`${colors[i]} duration-400 transition-all hover:bg-gray-200 group-data-[collapsible:icon]:justify-center  ${pathname === routes[i] ? 'bg-[#cecece] text-[#292c36]' : 'hover:bg-gray-200'}  ${Icon === LayoutDashboard ? 'bg-[#EFF8F2] hover:bg-[#CAF8E4] ' : 'hover:bg-gray-200 '}`}>
                            <SidebarMenuItem className={`bg-inherit w-full flex  items-center gap-2.5 cursor-pointer duration-400 `}>
                            <SidebarMenuButton className={`flex justify-between  font-normal text-[14px] lg:text-[16px]  ${Icon === LayoutDashboard ? ' hover:text-brandGreen' : 'hover:text-black-awesome '}`    
                     }>
                            <Link href={routes[i]} className='w-full justify-between items-center flex  '>
                            <div className='flex gap-2.5 items-center justify-start'>
                                   <Icon className={`w-5 h-5 flex items-center justify-center group-data-[collapsible=icon]:h-6 group-data-[collapsible=icon]:w-6 `}/>
                            <span className={`text-blackAwesome  group-data-[collapsible=icon]:hidden font-bold`}>{items[i]}</span>
                            </div>
                            <ArrowRight/>
                            </Link>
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



