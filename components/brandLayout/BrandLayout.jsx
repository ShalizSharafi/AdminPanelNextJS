import React from 'react'
import DynamicPageHeader from '../utilities/DynamicHeader'
import BrandBase from '../utilities/BrandUtilities/BrandBase'

export default function BrandLayout({sectionName,products,stats}) {
  return (
    <div className='w-full rounded-2xl bg-white p-5'>
      <DynamicPageHeader headertitle='Barnd Details'/>
      <BrandBase products={products} stats={stats} sectionName={sectionName}/>
    </div>
  )
}
