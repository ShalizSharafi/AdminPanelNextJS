import React from 'react'
import DynamicPageHeader from '../utilities/DynamicHeader'
import RelatedProductsBase from '../utilities/relatedProductsutilities/RelatedProductsBase'

export default function RelatedProductsMainLayout({categoryName,products,stats}) {
  return (
     <div className='w-full rounded-2xl bg-white p-5'>
        <DynamicPageHeader headertitle='Relevant Products'/>
        <RelatedProductsBase stats={stats} categoryName={categoryName} products={products}/>
      </div>
  )
}
