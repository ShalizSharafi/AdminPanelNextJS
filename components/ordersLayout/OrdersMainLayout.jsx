import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/tableUtilities/CustomeTable'
import OrderStatusChart from '../dashboardLayout/dashboardAnalytics/OrderStatusChart'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Separator } from '@base-ui/react'
import RevenueChart from '../dashboardLayout/dashboardAnalytics/RevenueChart'

///the data comes inside the layout
export default function OrdersMainLayout({orders,orderStatus,revenueByMonth}) {
  const tableHeadColumns = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'customer',
    header: 'Customer',
  },
  {
    accessorKey: 'total',
    header: 'Total',
  },
  {
    accessorKey: 'number',
    header: 'Items',
  },
  {
    accessorKey: 'totalnumber',
    header: 'Total Quantity',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
  {
    accessorKey: 'date',
    header: 'Date',
  },
]
  return(
    <div className='w-full rounded-2xl bg-white p-5'>
    <PagesTitle textColor='text-blackAwesome' topic='orders'/>
    <Card className={`mt-5`}>
      <CardHeader>
        <CardTitle>Order's Analytics</CardTitle>
      </CardHeader>
      <Separator/>
      <CardContent>
        <div className='grid gap-5  w-full grid-cols-1 lg:grid-cols-2'>
          <OrderStatusChart data={orderStatus}/>
          <RevenueChart data={revenueByMonth}/>
          </div>
      </CardContent>
    </Card>
    <CustomeTable columns={tableHeadColumns} data={orders} bgcolor='bg-blackAwesome' strokecolor='#2d2d2d' topic='orders' borderColor='border-blackAwesome' tableName='orders'/>
    
    
    </div>

  )
}




