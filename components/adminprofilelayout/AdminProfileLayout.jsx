import React from 'react'
import DynamicPageHeader from '../utilities/DynamicHeader'
import AdminBase from '../utilities/adminProfileUtilities/AdminBase'

export default function AdminProfileLayout() {
  return (
    <div className='w-full rounded-2xl  bg-white p-5'>
      {/* comonents render here */}
      <DynamicPageHeader href='/admin/profile' headertitle='Admin Profile Settings'/>
      <AdminBase/>

    </div>
  )
}
