import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function DynamicEditSave() {
  const buttons = ['Cancel','Save']

    {buttons.map((val)=>{
      return(
         <Button key={val} variant="outline" className="rounded-full px-6" asChild>
            <Link href="/admin/products">{val}</Link>
          </Button>
      )
    })}
}
