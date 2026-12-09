import React from 'react'
import DynamicPageHeader from '../utilities/DynamicHeader'
import DynamicBasicInformation from '../utilities/dynamicEditUtilities/DynamicBasicInformation'

export default function EditMainLayout({brand}) {
  return (
    <div className='flex flex-col gap-6 p-6'>
      <DynamicPageHeader headertitle='Edit Product' href='/'/>
      <DynamicBasicInformation brand={brand}/>
    </div>
  )
}
