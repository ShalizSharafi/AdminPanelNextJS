import React from 'react'
import Link from 'next/link'

export default function DashboardHeaderProfilePicture({src}) {
  return (
    <Link href='/admin/profile'>
    <figure className='w-12 h-12 rounded-full flex items-center justify-center overflow-hidden  cursor-pointer'>
       <img
          src={src || '/images/admin.png'}
          alt="img"
          className="w-full h-full object-cover"
        />
    </figure>
    </Link>
  )
}
