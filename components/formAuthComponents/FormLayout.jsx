import React from 'react'
import FormHeader from './FormHeader'
import FormTopPicture from './FormTopPicture'
import { Card } from '../ui/card'
import FormTitle from './FormTitle'
import FormContentTop from './FormContentTop'
import FormContent from './FormContent'

export default function FormLayout({src,alt,title,titleInfo}) {
  return (
    <Card className='w-full lg:w-1/2 flex flex-wrap p-5 lg:p-8 rounded-2xl bg-white *:border *:border-black '>
      <FormHeader/>
      <FormTopPicture src={src} alt={alt}/>
      {/* other parts of the form come here  */}
      <FormTitle title={title} titleInfo={titleInfo}/>
      <FormContentTop/>
      {/* /////or//// */}
      <div className='w-full flex items-center relative justify-center orBefore orAfter'>
       <span className='or'>Or</span>
      </div>
      <FormContent/>
    </Card>
  )
}
