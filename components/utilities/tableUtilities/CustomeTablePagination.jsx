'use client'
import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CustomeTablePagination({bgcolor,table}) {
       const pageCount = table.getPageCount()
       const pages = Array.from({length:pageCount},(_,index)=>index+1)
       const currentPage = table.getState().pagination.pageIndex
       
  
  return (
    <div className='w-full flex items-center justify-between mt-6'>

      <Button 
        variant='outline'
        onClick={()=>table.previousPage()}
        disabled={!table.getCanPreviousPage()}
        className={`border-blackAwesome/20 cursor-pointer text-white ${bgcolor}`}
      >
        <ChevronLeft />
        Previous
      </Button>

      <div className='flex items-center gap-2'>
       {pages.map((p)=>{
              return(
                     <Button onClick={()=>table.setPageIndex(p-1)} key={p} className={` cursor-pointer hover:bg-brandgreen  ${currentPage === p-1 ? `text-white bg-blackAwesome/50 ` :`${bgcolor} text-white`}`}>
                            {p}
                     </Button>
              )
       })}
       
      </div>

      <Button
        variant='outline'
        onClick={()=>table.nextPage()}
        disabled={!table.getCanNextPage()}
        className={`border-blackAwesome/20 cursor-pointer text-white ${bgcolor}`}
      >
        Next
        <ChevronRight />
      </Button>

    </div>
  )
}
