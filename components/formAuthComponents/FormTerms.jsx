import { register } from 'next/dist/next-devtools/userspace/pages/pages-dev-overlay-setup'
import React from 'react'

export default function FormTerms({register,error}) {
  return (
    <>
    <div className='flex items-center justify-start gap-2.5'>
    <input type="checkbox"  {...register('terms')}/>
    {error && <p className='w-full flex items-center justify-start'>{error}</p>}
    <p className='text-text-darkGray font-normal text-xs lg:text-[13px]'>I accept Terms and Conditions</p>
    </div>
    </>
  )
}
