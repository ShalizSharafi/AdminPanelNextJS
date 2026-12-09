import React from 'react'
import { Textarea } from '@/components/ui/textarea'

export default function DynamicEditTextArea() {
  return (
    <div className="md:col-span-2">
                <Textarea
                  placeholder="Short Description"
                  className="min-h-40 rounded-2xl px-5 py-4"
                />
              </div>
  )
}
