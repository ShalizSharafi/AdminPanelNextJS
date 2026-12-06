import React from 'react'
import PagesTitle from '../utilities/PagesTitle'
import CustomeTable from '../utilities/CustomeTable'

import CustomeTablePageTop from '../utilities/CustomeTablePageTop'
import CustomeTableHeader from '../utilities/CustomeTableHeader'
import { Table } from '../ui/table'

///the data comes inside the layout
export default function CategoryMainLayout({categories}) {
  const tableHeadColumns = ['ID','Icon/Image','Category Name','Date','Action']
  let action
  return(
    <>
    <PagesTitle topic='Categories'/>
    <CustomeTablePageTop/>
    <Table>
      <CustomeTableHeader TableColumns={tableHeadColumns}/>
    {
      categories.map((items)=>{
        return(<CustomeTable key={items.id} id={items.id} img={items.img} action={action} name={items.name} date={items.date} cellContent={items.id}/>)
      })
    }
    </Table>
    </>

  )
}




