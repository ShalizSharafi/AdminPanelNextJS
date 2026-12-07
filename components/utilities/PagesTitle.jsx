import React from 'react'

export default function PagesTitle({topic,textColor}) {
  return (
    <div className='w-full flex items-center '>
       <h3 className={`w-full capitalize flex text-start justify-start  items-center text-xl font-bold lg:text-2xl ${textColor}`}>{topic} List</h3>
    </div>
  )
}
