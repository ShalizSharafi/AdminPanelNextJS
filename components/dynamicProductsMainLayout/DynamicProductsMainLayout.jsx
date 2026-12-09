import React from 'react'
import DynamicProductPageHeader from '../utilities/dynamicPagesUtilities/DynamicProductPageHeader'
import DynamicProductsBasicInfo from '../utilities/dynamicPagesUtilities/DynamicProductsBasicInfo'

export default function DynamicProductsMainLayout() {
  return (
    <div className='w-full rounded-2xl bg-white p-5'>
      <DynamicProductPageHeader/>
      <DynamicProductsBasicInfo src={} category={} productname={} shortdesc={} brandname={}/>
    </div>
  )
}
