import React from 'react'
import BackBtn from './BackBtn'

export default function DynamicPageHeader({href,headertitle}) {
  return (
    <div className="flex w-full py-5">
      <div className="flex gap-2.5 items-center ">
        <BackBtn href={href}/>
        <h1 className="text-2xl  capitalize font-semibold text-blackAwesome">{headertitle}</h1>
      </div>
      </div>
  )
}
