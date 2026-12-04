import React from 'react'

export default function DashboardHeaderUserInfo({role,name}) {
  return (
    <div className='flex w-fit  flex-wrap *:w-full'>
      <span className='w-full flex items-center justify-start text-start text-black text-[14px] font-bold capitalize'>name{name}</span>
      <span className='w-full flex items-center justify-start text-start text-black font-normal text-xs capitalize'>role{role}</span>
    </div>
  )
}
