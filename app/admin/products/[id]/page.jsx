import DynamicProductsMainLayout from '@/components/dynamicProductsMainLayout/DynamicProductsMainLayout'
import React from 'react'

export async function DynamicProducts() {
  return (
    <div className='mt-20 w-full min-h-screen bg-blackAwesome/10 flex flex-wrap p-5'>
       <DynamicProductsMainLayout/>   
    </div>
  )
}

export default function page() {
  return (
    <DynamicProducts/>
  )
}

