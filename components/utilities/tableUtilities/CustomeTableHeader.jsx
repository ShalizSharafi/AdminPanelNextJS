import React from 'react'
import { TableHead } from '@/components/ui/table'
import { TableHeader } from '@/components/ui/table'
import { TableRow } from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'

export default function CustomeTableHeader({TableColumns}) {
  return (
    <TableHeader className={`bg-[#F9FAFB] hover:bg-none`}>
       <TableRow >
              <TableHead>
                     <Checkbox/>
              </TableHead>
              {TableColumns.map((t)=>{
                     return(
                            <>
                            <TableHead>{t}</TableHead>
                            </>
                     )
              })}
       </TableRow>
  </TableHeader>
  )
}
