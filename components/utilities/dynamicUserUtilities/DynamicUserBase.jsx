import React from 'react'
import { Card } from '@/components/ui/card'
import { CardHeader } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { CardContent } from '@/components/ui/card'
import { CardTitle } from '@/components/ui/card'
import DynamicUserInfo from './DynamicUserInfo'
import DynamicUserDetails from './DynamicUserDetails'
import DynamicUserColorfulCards from './DynamicUserColorfulCards'
import CustomeTable from '../tableUtilities/CustomeTable'

export default function DynamicUserBase({orderCount,orders,user}) {
  const tableHeadColumns = [
  { accessorKey: 'id', header: 'Order ID' },
  { accessorKey: 'total', header: 'Total' },
  { accessorKey: 'number', header: 'Number of Products' },
  { accessorKey: 'totalnumber', header: 'Total Items' },
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'status', header: 'Status' },
]

console.log('ORDER DATE:', orders.map(order => order.date))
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
              <DynamicUserInfo orderCount={orderCount} user={user}/>
              <Separator />
              <DynamicUserDetails user={user}/>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className={`mt-5`}>
        <CardHeader>
          <CardTitle> User's Order History</CardTitle>
        </CardHeader>
        <Separator />
        
              <DynamicUserColorfulCards orders={orders}/>
    
        </Card>

         <Card className={`mt-5`}>
        <CardHeader>
          <CardTitle>User's Order History Details</CardTitle>
        </CardHeader>
        <Separator />
         <div className='flex  flex-wrap w-full p-5'>
        <CustomeTable columns={tableHeadColumns} data={orders} bgcolor='bg-[#f49cbb]' strokecolor='#f49cbb' topic="user's order statistics" borderColor='border-[#f49cbb]' tableName='orders'/>
         </div>
        </Card>
    </>
  )
}
