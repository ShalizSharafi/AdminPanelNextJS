
import React from 'react'
import { Card } from '@/components/ui/card'
import { CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { CardContent } from '@/components/ui/card'
import { CardTitle } from '@/components/ui/card'
import CustomeTable from '../tableUtilities/CustomeTable'
import DynamicOrderInfo from './DynamicOrderInfo'

export default function DynamicOrderBase({orderItems,orders}) {

  const tableHeadColumns = [
  { accessorKey: 'image', header: 'Image' },
  { accessorKey: 'title', header: 'Product' },
  { accessorKey: 'quantity', header: 'Quantity' },
  { accessorKey: 'price', header: 'Unit Price' },
  { accessorKey: 'subtotal', header: 'Subtotal' },
]

const orderItemsSubTotal = orderItems.map((item)=>({
  ...item,
  subtotal: item.price * item.quantity
}))
console.log('ORDER ITEM:', orderItems[0])
  return (
    <>
    <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent >
          <div className="flex flex-col gap-6 md:flex-row">
              <div className="flex flex-1 flex-col gap-4">
                {/* //base info */}
              <DynamicOrderInfo orders={orders}/>
              <Separator />
            </div>
          </div>
        </CardContent>
      </Card>

       <Card className={`mt-5`}>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
        </CardHeader>
        <Separator />
        <div className='w-full flex-wrap flex p-5'>
{/* {It should show the products belonging to this specific order} */}
       <CustomeTable tableName="orderItems" columns={tableHeadColumns} data={orderItemsSubTotal} topic="Order's Details" bgcolor='bg-[#4e8098]' borderColor='border-[#4e8098]' strokecolor='#4e8098'  />
        </div>
        </Card>
    </>
  )
}
