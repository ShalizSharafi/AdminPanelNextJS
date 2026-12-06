import React from 'react'

export default function PagesTitle({topic}) {
  return (
    <div className='w-full flex items-center border'>
       <h3 className='w-full flex text-start justify-start text-blackAwesome  items-center text-xl font-bold lg:text-2xl'>{topic} List</h3>
    </div>
  )
}
