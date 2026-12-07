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
import { Trash2 } from 'lucide-react'
import { Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'


export default function CustomeTable({columns,data,bgcolor,topic,textColor,borderColor,strokecolor,tableName}) {
  const router = useRouter()
  const[sorting,setSorting] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const tableColumnsAction = {
    id:'actions', //we use id instead of accessorkey since it's action is not a propeprty in category data
    header:'Actions',
    cell:({row})=>(
       <div className="flex items-center gap-2">
      <Button className={`${borderColor} cursor-pointer hover:bg-white`} variant="outline">
        <Pencil stroke={strokecolor}/>
      </Button>

      <Button onClick={async()=>{
        const {data: deletedData,error} = await supabase.from(tableName).delete().eq('id',row.original.id).select()
        if(!error){
          router.refresh()
        }
        console.log('DELETED DATA:', deletedData,)
  console.log('DELETE ERROR:', error)
      }} className={`cursor-pointer`} variant="destructive">
        <Trash2/>
      </Button>
    </div>
    ) 
  }

 const tableColumns = [
  ...columns,
  tableColumnsAction,
 ]


  const table = useReactTable({
    data,
    columns : tableColumns,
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
     
        <Table className="min-w-[600px]">
      <CustomeTableHeader bgcolor={bgcolor} table={table} />
      <CustomeTableBody table={table} />
    </Table>
      
   <CustomeTablePagination bgcolor={bgcolor} table={table} />
   </>
  )
}
