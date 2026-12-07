'use client'
import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CustomeTablePagination({bgcolor,table}) {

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

        <Button
          className={`text-white cursor-pointer hover:bg-brandgreen ${bgcolor}`}
        >
          1
        </Button>

        <Button
          variant='outline'
          className='border-blackAwesome/20 cursor-pointer text-blackAwesome'
        >
          2
        </Button>

        <Button
          variant='outline'
          className='border-blackAwesome/20 cursor-pointer text-blackAwesome'
        >
          3
        </Button>

        <span className='px-1 text-blackAwesome'>...</span>

        <Button
          variant='outline'
          className='border-blackAwesome/20 cursor-pointer text-blackAwesome'
        >
          10
        </Button>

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
