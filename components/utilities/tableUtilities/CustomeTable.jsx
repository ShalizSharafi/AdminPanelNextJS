import React from 'react'
import CustomeTableBody from './CustomeTableBody'

export default function CustomeTable({id,img,name,date,action,cellContent}) {
  return (
    
   <CustomeTableBody id={id} img={img} action={action} date={date} name={name} cellContent={cellContent}/>
   
  )
}
