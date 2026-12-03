import React from 'react'
import Image from 'next/image'

export default function DashboardHeaderProfilePicture({src}) {
  return (
    <figure className='w-14 h-14 rounded-full flex items-center justify-center overflow-hidden border border-black cursor-pointer'>
      <Image src={src} alt='user' height={56} width={56}/>
    </figure>
  )
}
