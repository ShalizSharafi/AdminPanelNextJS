import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/tableUtilities/CustomeTable'

import CustomeTablePageTop from '../utilities/tableUtilities/CustomeTablePageTop'
import CustomeTablePagination from '../utilities/tableUtilities/CustomeTablePagination'


///the data comes inside the layout
export default function CategoryMainLayout({categories}) {
  const tableHeadColumns = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'image',
    header: 'Icon/Image',
  },
  {
    accessorKey: 'name',
    header: 'Category Name',
  },
  {
    accessorKey: 'created_at',
    header: 'Date',
  },
]
  return(
    <div className='w-full rounded-2xl bg-white p-5'>
    <PagesTitle topic='Categories'/>
    <CustomeTablePageTop/>
    <CustomeTable columns={tableHeadColumns} data={categories} bgcolor='bg-brandGreen'/>
    <CustomeTablePagination bgcolor='bg-brandGreen'/>
    </div>

  )
}




