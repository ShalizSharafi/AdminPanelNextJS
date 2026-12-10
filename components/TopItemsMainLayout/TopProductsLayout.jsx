import React from 'react'
import DynamicPageHeader from '../utilities/DynamicHeader'
import TopProductBase from '../utilities/TopItemsUtilities/TopProductBase'

export default function TopProductsLayout({products}) {
  return (
    <div className='w-full rounded-2xl  bg-white p-5'>
        <DynamicPageHeader headertitle="Top Products" href='/'/>
        <TopProductBase products={products}/>
    </div>
  )
}
