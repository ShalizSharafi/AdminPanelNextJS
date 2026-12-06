'use client'
import React from 'react'
import CustomeTableBody from './CustomeTableBody'
import CustomeTableHeader from './CustomeTableHeader'
import { Table } from '@/components/ui/table'
import {flexRender,getCoreRowModel,useReactTable,
} from '@tanstack/react-table'

export default function CustomeTable({columns,data,bgcolor}) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel()
  })//So now TanStack has the table information inside table.

  return (
    <Table>
      <CustomeTableHeader bgcolor={bgcolor} table={table} />
      <CustomeTableBody table={table} />
    </Table>
   
  )
}
