import React from 'react'
import { CardAction } from '../ui/card'

export default function FormSubmitButton({btnAction}) {
  return (
    <CardAction className={`w-full py-2.5 bg-brandGreen text-white text-[15px] lg:text-[16px] rounded-4xl font-bold flex justify-center items-center capitalize`}>
       {btnAction}
    </CardAction>
  )
}
