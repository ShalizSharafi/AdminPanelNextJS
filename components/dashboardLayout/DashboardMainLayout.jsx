import React from 'react'
import DashboardTop from './DashboardTop'

export default function DashboardMainLayout() {
  return (
    <div className='w-full flex  rounded-2xl  flex-wrap bg-white p-5'>
      {/* {wrapped components come here} */}
      <DashboardTop />
      
    </div>
  )
}
