'use client'
import React from 'react'
import CustomeTableBody from './CustomeTableBody'
import CustomeTableHeader from './CustomeTableHeader'
import { Table } from '@/components/ui/table'
import {flexRender,getCoreRowModel,useReactTable,getPaginationRowModel
} from '@tanstack/react-table'
import CustomeTablePagination from './CustomeTablePagination'

export default function CustomeTable({columns,data,bgcolor}) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel : getPaginationRowModel(),
    initialState:{
      pagination:{
        pageIndex :0,
        pageSize:10,
      },
    },

  })//So now TanStack has the table information inside table.

  return (
   <>
    <Table>
      <CustomeTableHeader bgcolor={bgcolor} table={table} />
      <CustomeTableBody table={table} />
    </Table>
   <CustomeTablePagination bgcolor='bg-brandGreen' table={table} />
   </>
  )
}
