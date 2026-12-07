'use client'
import React, { useState } from 'react'
import CustomeTableBody from './CustomeTableBody'
import CustomeTableHeader from './CustomeTableHeader'
import { Table } from '@/components/ui/table'
import {flexRender,getCoreRowModel,useReactTable,getPaginationRowModel
} from '@tanstack/react-table'
import CustomeTablePagination from './CustomeTablePagination'
import CustomeTablePageTop from './CustomeTablePageTop'
import { getFilteredRowModel } from '@tanstack/react-table'
import { getSortedRowModel } from '@tanstack/react-table'

export default function CustomeTable({columns,data,bgcolor,topic,textColor,borderColor,strokecolor}) {
  const[sorting,setSorting] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel : getPaginationRowModel(),
    getFilteredRowModel : getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    initialState:{
      pagination:{
        pageIndex :0,
        pageSize:10,
      },
    },
    state: {
  sorting,
  globalFilter,
},

onSortingChange :setSorting,
onGlobalFilterChange : setGlobalFilter,


  })//So now TanStack has the table information inside table.

  return (
   <>
   <CustomeTablePageTop textColor={textColor} bgcolor={bgcolor} table={table} topic={topic} borderColor={borderColor} strokecolor={strokecolor} />
    <Table>
      <CustomeTableHeader bgcolor={bgcolor} table={table} />
      <CustomeTableBody table={table} />
    </Table>
   <CustomeTablePagination bgcolor={bgcolor} table={table} />
   </>
  )
}
