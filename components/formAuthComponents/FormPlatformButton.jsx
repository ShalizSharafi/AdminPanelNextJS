import React from 'react'
import Link from 'next/link'

export default function FormPlatformButton() {
  return (
    <ul className='w-full flex gap-5 items-center '>
      <li className='formPlatformButtons'><Link className='w-full h-full flex items-center justify-center gap-2.5' href='#'>
       <span></span><span>Google</span>
      </Link></li>
      <li className='formPlatformButtons'><Link className='w-full h-full flex items-center justify-center gap-2.5' href='#'>
       <span></span><span>FaceBook</span>
      </Link></li>
    </ul>
  )
}
