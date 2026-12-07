import React from 'react'
import CustomeFiltering from './CustomeFiltering'
import CustomeSearch from './CustomeSearch'

export default function CustomeTablePageTop({table,topic,bgcolor,textColor,borderColor,strokecolor}) {
  return (
    <div className='w-full mt-12 mb-10 flex items-center'>
    <div className='w-1/2 flex items-center justify-start'>
    <CustomeSearch strokecolor={strokecolor} borderColor={borderColor} topic={topic} table={table}/>
    </div>
    <div className='w-1/2 flex items-center justify-end'>
      <CustomeFiltering textColor={textColor} bgcolor={bgcolor} table={table}/>
    </div>
    </div>
  )
}
