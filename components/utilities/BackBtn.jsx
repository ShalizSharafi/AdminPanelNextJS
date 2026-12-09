import React from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function BackBtn({ href }) {
  return (
    <Link
      href={href}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md  bg-background hover:bg-accent"
      aria-label="Go back"
    >
      <ArrowLeft className="h-4 w-4" />
    </Link>
  )
}