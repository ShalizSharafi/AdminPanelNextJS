import React from 'react'
import { Button } from '../ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function BackBtn({href}) {
  return (
      <Button variant="outline" size="icon" asChild>
            <Link href={href} aria-label="Back to products">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
  )
}
