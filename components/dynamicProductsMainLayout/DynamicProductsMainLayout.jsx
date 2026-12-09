import React from 'react'
import DynamicPageHeader from '../utilities/DynamicHeader'
import DynamicProductsBasicInfo from '../utilities/dynamicProductUtilities/DynamicProductsBasicInfo'

export default function DynamicProductsMainLayout({src,category,productname,shortdesc,brandname}) {
  return (
    <div className='w-full rounded-2xl bg-white p-5'>
      <DynamicPageHeader headertitle='Product Details' href='/admin/products'/>
      <DynamicProductsBasicInfo src={src} category={category} productname={productname} shortdesc={shortdesc} brandname={brandname}/>
    </div>
  )
}
