'use client'
import React from 'react'
import DashboardHeaderSearch from './DashboardHeaderSearch'
import { useSidebar } from '@/components/ui/sidebar'
import DashboardHeaderProfilePicture from './DashboardHeaderProfilePicture'
import DashboardHeaderUserInfo from './DashboardHeaderUserInfo'


export default function DashboardHeader({src,role,name}) {

  const {state,isMobile} = useSidebar()


  return (
    <header className={`h-20 duration-400 flex items-center  *:h-full fixed top-0 *:border *:border-black right-0 ${isMobile ? 'w-full' : ''} ${state === 'collapsed' ? 'w-[91.67vw]' :'w-3/4'}`}>
    <div className='flex w-2/3 px-5 lg:w-1/2 items-center justify-start'>
    <DashboardHeaderSearch isMobile={isMobile}/>
    </div>
    <div className='hidden *:border gap-2.5 lg:flex px-5 lg:w-1/2 items-center justify-end'>
    <DashboardHeaderProfilePicture src={src}/>
    <DashboardHeaderUserInfo role={role} name={name}/>
    </div>
    <div className='flex w-1/3 lg:hidden'></div>
    </header>
  )
}
