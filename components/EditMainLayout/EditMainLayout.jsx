import React from 'react'
import DynamicPageHeader from '../utilities/DynamicHeader'
import DynamicBasicInformation from '../utilities/dynamicEditUtilities/DynamicBasicInformation'

export default function EditMainLayout({brand}) {
  return (
    <div className='w-full rounded-2xl bg-white p-5'>
      <DynamicPageHeader headertitle='Edit Product' href='/'/>
      <DynamicBasicInformation brand={brand}/>
    </div>
  )
}
