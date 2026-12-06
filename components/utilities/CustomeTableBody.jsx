import React from 'react'
import { TableBody, TableCell, TableRow } from '../ui/table'

export default function CustomeTableBody({id,img,name,date,action,cellContent}) {
  return (
    <TableBody>
       <TableRow>
              <TableCell>{cellContent === id && '#'+id }</TableCell>
              <TableCell>{img}</TableCell>
              <TableCell>{name}</TableCell>
              <TableCell>{date}</TableCell>
              <TableCell>{action}</TableCell>
       </TableRow>
    </TableBody>
  )
}
