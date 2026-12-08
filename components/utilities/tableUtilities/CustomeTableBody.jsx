import React from 'react'
import { TableBody, TableCell, TableRow } from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { flexRender } from '@tanstack/react-table'

export default function CustomeTableBody({table}) {
  const rows = table.getRowModel().rows
  return (
    <TableBody>
       {rows.map((r)=>{
        const innerCells = r.getVisibleCells()
        return(
          <TableRow className={`h-10 hover:bg-muted/75 duration-400`}  key={r.id}>
            <TableCell>
                     <Checkbox/>
      </TableCell>
            {innerCells.map((i)=>{
              return(
                <TableCell className={`text-blackAwesome font-normal text-[15px]`} key={i.id}>
                    {flexRender(i.column.columnDef.cell, i.getContext())}
                </TableCell>
              )
            })}
          </TableRow>
        )
       })}
    </TableBody>
  )
}


