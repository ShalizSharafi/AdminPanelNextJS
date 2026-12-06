import React from 'react'
import { TableHead } from '../ui/table'
import { TableHeader } from '../ui/table'
import { TableRow } from '../ui/table'

export default function CustomeTableHeader({TableColumns}) {
  return (
    <TableHeader className={`bg-[#F9FAFB] hover:bg-none`}>
       <TableRow >
              {TableColumns.map((t)=>{
                     return(
                            <TableHead>{t}</TableHead>
                     )
              })}
       </TableRow>
  </TableHeader>
  )
}
