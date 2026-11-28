import React from 'react'
import Image from 'next/image'

export default function FormTopPicture({src,alt}) {
  return (
    <div className='w-full flex items-center justify-start mt-8'>
      <figure className='flex items-center justify-center *:object-cover'>
       <Image src={src} alt={alt} width={100} height={100}/>
      </figure>
    </div>
  )
}
