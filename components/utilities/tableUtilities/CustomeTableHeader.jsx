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


              {innerHeads.map((i) => (
  <TableHead
    className={`text-white ${
      i.column.getCanSort() ? 'cursor-pointer select-none' : ''
    }`}
    key={i.id}
    onClick={i.column.getToggleSortingHandler()}
  >
    {flexRender(i.column.columnDef.header, i.getContext())}

    {{
      asc: ' ↑',
      desc: ' ↓',
    }[i.column.getIsSorted()] ?? null}
  </TableHead>
))}
              
       </TableRow>
              )
       })}
  </TableHeader>
  )
}


// i.column gives us the column object associated with that header.
// getCanSort(), getToggleSortingHandler(), and getIsSorted() are TanStack Table methods