import React from 'react'
import DynamicPageHeader from '../utilities/DynamicHeader'
import DynamicOrderBase from '../utilities/dynamicOrdersUtilities/DynamicOrderBase'

export default function DynamicOrderLayout({orders,orderItems}) {
  return (
    <div className='w-full rounded-2xl bg-white p-5'>
    <DynamicPageHeader href='/admin/orders' headertitle='Order Details'/>
    <DynamicOrderBase orders={orders} orderItems={orderItems} />
    </div>
  )
}
