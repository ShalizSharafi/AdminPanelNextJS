import DashboardMainLayout from '@/components/dashboardLayout/DashboardMainLayout'
import React from 'react'

export const metadata = {
  title: 'Dashboard | Hourglass - Admin Dashboard',
}

export default function page() {
  return (
    // <h1>text admin things inner contents assemble here more like homepage and rhen we navigate with [], don't forget</h1>
    <div className='mt-20 p-5 lg:p-10 bg-homedashboardbg'>
      <DashboardMainLayout />
    </div>
  )
}


// https://sellzy-dashboard-next.netlify.app/signin