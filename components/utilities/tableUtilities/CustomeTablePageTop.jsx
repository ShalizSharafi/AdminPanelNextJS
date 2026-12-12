import React from 'react'
import CustomeFiltering from './CustomeFiltering'
import CustomeSearch from './CustomeSearch'

export default function CustomeTablePageTop({table,topic,bgcolor,textColor,borderColor,strokecolor, tableName}) {
  return (
    <div className='w-full  gap-5  flex-wrap mt-12 mb-5 flex items-center'>
    <div className='w-1/2 flex items-center justify-start'>
    <CustomeSearch strokecolor={strokecolor} borderColor={borderColor} topic={topic} table={table}/>
    </div>
    <div className='w-full  flex items-center justify-start'>
      <CustomeFiltering tableName={tableName} textColor={textColor} bgcolor={bgcolor} table={table}/>
    </div>
    </div>
  )
}
