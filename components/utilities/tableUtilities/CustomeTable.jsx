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
import Link from 'next/link'
import { Eye } from 'lucide-react'
import { formatDate } from '@/lib/utilsFunctions/formatDate'
import { Separator } from '@/components/ui/separator'


export default function CustomeTable({columns,data,bgcolor,topic,textColor,borderColor,strokecolor,tableName}) {
  const router = useRouter()
  const[sorting,setSorting] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')

  const tableColumnsAction = {
    id:'actions', //we use id instead of accessorkey since it's action is not a propeprty in category data
    header:'Actions',
    cell:({row})=>(
       <div className="flex items-center gap-2">
        {/* view */}
         {['orders','users','reports'].includes(tableName) && (
        <Button
          className={`${borderColor} border-[0.2px] duration-400 hover:scale-95 cursor-pointer hover:bg-white/50`}
          variant="outline"
          asChild
        >
          <Link
            href={
  tableName === 'users'
    ? `/admin/users/${row.original.id}`
    : tableName === 'orders'
      ? `/admin/orders/${row.original.id}`
      : tableName === 'categories'
        ? `/admin/categories/${row.original.id}`
        : tableName === 'reports'
          ? `/admin/reports/top-products`
          : '#'
}
          >
            <Eye stroke={strokecolor} />
          </Link>
        </Button>
      )}

      {/* edit */}
      { ['products','reports'].includes(tableName) && <Button  className={`${borderColor} border-[0.2px] duration-400 hover:scale-95  cursor-pointer hover:bg-white`}
    variant="outline"
    asChild >
         <Link
      href={
        tableName === 'products'
          ? `/admin/products/${row.original.id}/edit`
          : `/admin/users/${row.original.id}/edit`
      }
    >
      <Pencil stroke={strokecolor}/>
    </Link>
        
      </Button>}

      {/* delete */}

     {(tableName !== 'reports') && (
       <Button  onClick={async()=>{
        const {data: deletedData,error} = await supabase.from(tableName).delete().eq('id',row.original.id).select()
        if(!error){
          router.refresh()
        }
        console.log('DELETED DATA:', deletedData,)
  console.log('DELETE ERROR:', error)
      }} className={`cursor-pointer bg-transparent hover:bg-blackAwesome/20 duration-400 hover:scale-95 `} variant="destructive">
        <Trash2 stroke='#2e2e2e'/>
      </Button>
     )}
    </div>
    ) 
  }

   const formattedColumns = columns.map((c)=>{
    console.log('COLUMN:', c)
  if (c.accessorKey === 'created_at' || c.accessorKey === 'date') {
  return {
    ...c,
    cell: ({row}) => formatDate(row.original[c.accessorKey]),
  }
}

  if(c.accessorKey === 'image'){
    return{
      ...c,
      cell:({row})=>(
        <img
          src={row.original.image}
          alt={row.original.name}
          className="w-10 h-10 rounded-lg object-cover"
        />
      )
    }
  }

  if(c.accessorKey === 'status' && tableName === 'orders'){
    return{
      ...c,
      cell :({row}) =>{
        const status = row.original.status

        const statusColors = {
          pending:'bg-[#ff6700] text-white',
          cancelled:'bg-[#c0c0c0] text-white',
          completed:'bg-[#004e98] text-white',
        }

         return (
        <span className={`px-2 py-1 rounded-xl text-xs font-medium ${statusColors[status?.toLowerCase()] || 'bg-gray-100 text-gray-600'}`}>
          {status}
        </span>
      )
      }
    }
  }

  if(c.accessorKey === 'name' && tableName === 'products'){
    return{
      ...c,
      cell : ({row})=>(
         <Link
        href={`/admin/products/${row.original.id}`}
        className="hover:underline hover:text-blue-300"
      >
        {row.original.name}
      </Link>
      )
    }
  }

  if(c.accessorKey === 'customer' && tableName === 'orders'){
    return{
      ...c,
      cell:({row})=>(
         <Link
        href={`/admin/users/${row.original.user_id}`}
        className="hover:underline hover:text-blue-300"
      >
        {row.original.customer}
      </Link>
      )
    }
  }

  if(c.accessorKey === 'id' && tableName === 'orders'){
    return{
      ...c,
      cell : ({row})=>(
         <Link
        href={`/admin/orders/${row.original.id}`}
        className="hover:underline hover:text-blue-300"
      >
        {row.original.id}
      </Link>
      )
    }
  }

  if (c.accessorKey === 'name' && tableName === 'users') {
  return {
    ...c,
    cell: ({ row }) => (
      <Link
        href={`/admin/users/${row.original.id}`}
        className="hover:underline hover:text-blue-300"
      >
        {row.original.name}
      </Link>
    )
  }
}

 if (c.accessorKey === 'title' && tableName === "orders") {
  return {
    ...c,
    cell: ({ row }) => (
      <Link
        href={`/admin/products/${row.original.product_id}`}
        className="hover:underline hover:text-blue-300"
      >
        {row.original.name}
      </Link>
    )
  }
}
  
if (c.accessorKey === 'Top_Products' && tableName === 'reports') {
  return {
    ...c,
    cell: ({ row }) => {
      console.log('REPORT ROW:', row.original)

      return (
        <Link
          className="hover:underline hover:text-blue-300"
          href="/admin/reports/top-products"
        >
          View Top Products
        </Link>
      )
    }
  }
}


if (c.accessorKey === 'relavantproducts' && tableName === 'categories') {
  return {
    ...c,
    cell: ({ row }) => {
      const slug = row.original.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')

      return (
        <Link className='hover:underline hover:text-blue-300 ' href={`/admin/categories/related-products/${slug}`}>
          View Related Products
        </Link>
      )
    }
  }
}

if (c.accessorKey === 'brand' && tableName === 'products') {
  return {
    ...c,
    cell: ({ row }) => (
      <Link
        href={`/admin/brands/${encodeURIComponent(row.original.brand)}`}
        className="hover:underline hover:text-blue-300"
      >
        {row.original.brand}
      </Link>
    )
  }
}

if (c.accessorKey === 'category' && tableName === 'products') {
  return {
    ...c,
    cell: ({ row }) => {
  const slug = row.original.category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  return (
    <Link
      className="hover:underline hover:text-blue-300"
      href={`/admin/categories/related-products/${slug}`}
    >
      {row.original.category}
    </Link>
  )
}
  }
}

if (c.accessorKey === 'name' && tableName === 'categories') {
  return {
    ...c,
    cell: ({ row }) => {
  const slug = row.original.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  return (
    <Link
      className="hover:underline hover:text-blue-300"
      href={`/admin/categories/related-products/${slug}`}
    >
      {row.original.name}
    </Link>
  )
}
  }
}

  return c
 })
  

 const tableColumns = tableName === 'reports' ? formattedColumns : [
  ...formattedColumns,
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
   <CustomeTablePageTop textColor={textColor} bgcolor={bgcolor} table={table} topic={topic} tableName={tableName} borderColor={borderColor} strokecolor={strokecolor} />
     
        <Table className="min-w-150">
      <CustomeTableHeader bgcolor={bgcolor} table={table} />
      <CustomeTableBody table={table} />
    </Table>
      
   <CustomeTablePagination bgcolor={bgcolor} table={table} />
   
   </>
  )
}
