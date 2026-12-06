import React from 'react'
import { TableHead } from '@/components/ui/table'
import { TableHeader } from '@/components/ui/table'
import { TableRow } from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { flexRender } from '@tanstack/react-table'

export default function CustomeTableHeader({table,bgcolor}) {
       const columns = table.getHeaderGroups()
  return (
    <TableHeader className={`${bgcolor}`}>
       {columns.map((val)=>{
              const innerHeads = val.headers
              return(
              <TableRow  key={val.id}>
              <TableHead>
                     <Checkbox/>
              </TableHead>


              {innerHeads.map((i)=>{
                     return(
                            <TableHead className={`text-white`} key={i.id}>{flexRender(
  i.column.columnDef.header,
  i.getContext()
)}</TableHead>
                     )
              })}
              
       </TableRow>
              )
       })}
  </TableHeader>
  )
}
