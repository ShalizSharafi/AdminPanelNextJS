import React from 'react'

export default function FormSpan({span,title}) {
  return (
    <div className={`w-full flex items-center relative justify-center spanBefore spanAfter gap-2.5 ${title === 'Welcome Back' ? 'my-5' :'mt-0 '}`}>
       <span className='or'>{span}</span>
   </div>
  )
}
