import React from 'react'
import { Button } from '../ui/button'

export default function FormSubmitButton({ btnAction,isSubmitting }) {
  return (
    <Button
      type="submit" disabled={isSubmitting}
      className="w-full cursor-pointer py-2.5 h-auto bg-brandGreen text-white text-[15px] lg:text-[16px] duration-400 rounded-4xl font-bold capitalize"
    >
        {isSubmitting ? 'loading ...' : btnAction}
    </Button>
  )
}


//isSubmitting is a boolean provided by React Hook Form.
// false → form is not being submitted
// true → form is currently submitting
// false → submission has finished