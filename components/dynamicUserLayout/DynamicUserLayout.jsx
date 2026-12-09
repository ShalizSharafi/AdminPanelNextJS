import React from 'react'
import DynamicPageHeader from '../utilities/DynamicHeader'
import DynamicUserBase from '../utilities/dynamicUserUtilities/DynamicUserBase'

export default function DynamicUserLayout() {
  return (
     <div className='w-full rounded-2xl bg-white p-5'>
          <DynamicPageHeader headertitle="user's order history" href='/'/>
          <DynamicUserBase/>
        </div>
  )
}
