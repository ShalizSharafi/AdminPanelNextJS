import React from 'react'
import { Button } from '../ui/button'

export default function FormSubmitButton({ btnAction }) {
  return (
    <Button
      type="submit"
      className="w-full cursor-pointer py-2.5 h-auto bg-brandGreen text-white text-[15px] lg:text-[16px] duration-400 rounded-4xl font-bold capitalize"
    >
      {btnAction}
    </Button>
  )
}
