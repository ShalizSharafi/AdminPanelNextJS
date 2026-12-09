import React from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function DynamicEditSave() {
  return (
    <div className="flex justify-end gap-3">
          <Button variant="outline" className="rounded-full px-6" asChild>
           
            <Link href="/admin/products">Cancel</Link>
          </Button>
          <Button className="rounded-full px-6">Save</Button>
     </div>
  )
}
