import React from 'react'
import DynamicProductPageHeader from '../utilities/dynamicPagesUtilities/DynamicProductPageHeader'
import DynamicProductsBasicInfo from '../utilities/dynamicPagesUtilities/DynamicProductsBasicInfo'

export default function DynamicProductsMainLayout({src,category,productname,shortdesc,brandname}) {
  return (
    <div className='w-full rounded-2xl bg-white p-5'>
      <DynamicProductPageHeader href='/admin/products'/>
      <DynamicProductsBasicInfo src={src} category={category} productname={productname} shortdesc={shortdesc} brandname={brandname}/>
    </div>
  )
}
