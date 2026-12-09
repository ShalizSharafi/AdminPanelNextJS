import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/tableUtilities/CustomeTable'

///the data comes inside the layout
export default function CategoryMainLayout({categories}) {
  const tableHeadColumns = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'name',
    header: 'Category Name',
  },
  {
    accessorKey: 'relavantproducts',
    header: 'Related Products',
  },
  {
    accessorKey: 'created_at',
    header: 'Date',
  },
]
  return(
    <div className='w-full rounded-2xl bg-white p-5'>
    <PagesTitle textColor='text-yellowAwesome' topic='Categories'/>
    <CustomeTable columns={tableHeadColumns} data={categories} bgcolor='bg-yellowAwesome' strokecolor='#EED494' topic='categories' borderColor='border-yellowAwesome' tableName='categories'/>
    </div>

  )
}




