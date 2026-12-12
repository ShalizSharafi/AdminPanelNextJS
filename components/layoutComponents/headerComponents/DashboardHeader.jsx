'use client'
import React, { useEffect } from 'react'
import DashboardHeaderSearch from './DashboardHeaderSearch'
import { useSidebar } from '@/components/ui/sidebar'
import DashboardHeaderProfilePicture from './DashboardHeaderProfilePicture'
import DashboardHeaderUserInfo from './DashboardHeaderUserInfo'
import Hamburger from './Hamburger'
import { useAdminProfileStore } from '@/app/store/adminProfileStore'


export default function DashboardHeader() {

  const {state,isMobile} = useSidebar()
  const profile = useAdminProfileStore((state)=>state.profile)
  useEffect(()=>{
     useAdminProfileStore.persist.rehydrate()
  },[])
  return (
    <header className={`h-20 bg-sidebar duration-400 flex items-center  *:h-full fixed top-0  right-0 ${isMobile ? 'w-full z-900' : 'z-1000'} ${state === 'collapsed' ? 'w-[91.67vw]' :'w-3/4'}`}>
    <div className='hidden lg:flex px-5 lg:w-1/2 items-center justify-start'>
    <DashboardHeaderSearch isMobile={isMobile}/>
    </div>
    <div className='flex px-5 gap-2.5 w-1/3 items-center justify-start lg:hidden '>
    <Hamburger/>

    </div>
    <div className='flex *:border w-2/3 gap-2.5 px-5 lg:w-1/2 items-center justify-end'>
    <DashboardHeaderProfilePicture src={profile.src}/>
    <DashboardHeaderUserInfo role={profile.role} name={profile.name}/>
    </div>
    </header>
  )
}
