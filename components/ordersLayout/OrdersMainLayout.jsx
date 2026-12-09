import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/tableUtilities/CustomeTable'

///the data comes inside the layout
export default function OrdersMainLayout({orders}) {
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
    <CustomeTable columns={tableHeadColumns} data={orders} bgcolor='bg-blackAwesome' strokecolor='#2d2d2d' topic='orders' borderColor='border-blackAwesome' tableName='orders'/>
    </div>

  )
}




