import React from 'react'
import DashboardHeaderSearch from './DashboardHeaderSearch'

export default function DashboardHeader() {
  return (
    <header className={`w-3/4 h-20 duration-400 flex items-center *:border *:border-black *:h-full  fixed top-0 right-0`}>
    <div className='flex w-2/3 px-5 lg:w-1/2 items-center justify-start'>
    <DashboardHeaderSearch/>
    </div>
    <div className='hidden lg:flex lg:w-1/2'></div>
    <div className='flex w-1/3 lg:hidden'></div>
    </header>
  )
}
