'use client'
import React from 'react'
import CustomeTableBody from './CustomeTableBody'
import CustomeTableHeader from './CustomeTableHeader'
import { Table } from '@/components/ui/table'
import {flexRender,getCoreRowModel,useReactTable,getPaginationRowModel
} from '@tanstack/react-table'
import CustomeTablePagination from './CustomeTablePagination'
import CustomeTablePageTop from './CustomeTablePageTop'
import { getFilteredRowModel } from '@tanstack/react-table'

export default function CustomeTable({columns,data,bgcolor}) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel : getPaginationRowModel(),
    getFilteredRowModel : getFilteredRowModel(),
    initialState:{
      pagination:{
        pageIndex :0,
        pageSize:10,
      },
    },

  })//So now TanStack has the table information inside table.

  return (
   <>
   <CustomeTablePageTop table={table} />
    <Table>
      <CustomeTableHeader bgcolor={bgcolor} table={table} />
      <CustomeTableBody table={table} />
    </Table>
   <CustomeTablePagination bgcolor='bg-brandGreen' table={table} />
   </>
  )
}
