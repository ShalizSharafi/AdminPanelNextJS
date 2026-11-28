import FormLayout from '@/components/formAuthComponents/FormLayout'
import React from 'react'

export default function page() {
  return (
   <main className='w-full flex items-center justify-center p-10 lg:py-16 lg:px-0 bg-brandBlue'>
      <FormLayout src='/formPics/signupPic.webp' alt='image' title='sign up' titleInfo='First Create our platform? Sign up in with seconds.'/>
   </main>
  )
}
