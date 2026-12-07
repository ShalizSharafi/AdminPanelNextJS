import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/tableUtilities/CustomeTable'

///the data comes inside the layout
export default function ReportsMainLayout({reports}) {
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
    accessorKey: 'items',
    header: 'Items',
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
  },
  {
    accessorKey: 'tax',
    header: 'Tax',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
  {
    accessorKey: 'created_at',
    header: 'Date',
  },
  
]
  return(
    <div className='w-full rounded-2xl bg-white p-5'>
    <PagesTitle textColor='text-greenAwesome' topic='reports'/>
    <CustomeTable columns={tableHeadColumns} data={reports} bgcolor='bg-greenAwesome' strokecolor='#6EE4C3' topic='reports' borderColor='border-greenAwesome' tableName='reports'/>
    </div>

  )
}




