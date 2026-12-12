import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function AdminProfileActions() {
       const buttons = ['Cancel','Save']

  return(
    <div className="flex justify-end gap-3 mt-5">
             {buttons.map((val)=>{
       return(
              <Button key={val} variant="outline" className="rounded-full px-6" asChild>
                {/* TODO: href -> wherever Cancel should go */}
                <Link href="/">{val}</Link>
              </Button>
       )
  })}
            </div>
  )
  
}
