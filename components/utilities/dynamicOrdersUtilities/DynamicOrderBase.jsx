
import React from 'react'
import { Card } from '@/components/ui/card'
import { CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { CardContent } from '@/components/ui/card'
import { CardTitle } from '@/components/ui/card'
import CustomeTable from '../tableUtilities/CustomeTable'
import DynamicOrderInfo from './DynamicOrderInfo'

export default function DynamicOrderBase({orderItems}) {

  const tableHeadColumns = [
  { accessorKey: 'image', header: 'Image' },
  { accessorKey: 'title', header: 'Product' },
  { accessorKey: 'quantity', header: 'Quantity' },
  { accessorKey: 'price', header: 'Unit Price' },
  { accessorKey: 'subtotal', header: 'Subtotal' },
]
  return (
    <>
    <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <div className="flex flex-col gap-6 md:flex-row">
              <div className="flex flex-1 flex-col gap-4">
                {/* //base info */}
              <DynamicOrderInfo orderItems={orderItems}/>
              <Separator />
            </div>
          </div>
        </CardContent>
      </Card>

       <Card className={`mt-5`}>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
        </CardHeader>
        <div className='w-full flex-wrap flex p-5'>
{/* {It should show the products belonging to this specific order} */}
       <CustomeTable tableName="orderItems" columns={tableHeadColumns} data={orderItems} topic="Order's Details" bgcolor='bg-[#4e8098]' borderColor='border-[#4e8098]' strokecolor='#4e8098'  />
        </div>
        </Card>
    </>
  )
}
