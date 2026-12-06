import React from 'react'
import { TableBody, TableCell, TableRow } from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'

export default function CustomeTableBody({id,img,name,date,action,cellContent}) {
  return (
    <TableBody>
       <TableRow>
              <TableCell>
                     <Checkbox/>
              </TableCell>
              <TableCell>{cellContent === id && '#'+id }</TableCell>
              <TableCell>{img}</TableCell>
              <TableCell>{name}</TableCell>
              <TableCell>{date}</TableCell>
              <TableCell>{action}</TableCell>
       </TableRow>
    </TableBody>
  )
}
