import React from 'react'
import CustomeFiltering from './CustomeFiltering'
import CustomeSearch from './CustomeSearch'

export default function CustomeTablePageTop({table}) {
  return (
    <div className='w-full mt-12 mb-10 flex items-center'>
    <div className='w-1/2 flex items-center justify-start'>
    <CustomeSearch table={table}/>
    </div>
    <div className='w-1/2 flex items-center justify-end'>
      <CustomeFiltering/>
    </div>
    </div>
  )
}
