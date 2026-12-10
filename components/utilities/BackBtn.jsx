'use client'
import React from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function BackBtn() {
  const router = useRouter()
  return (
    <button onClick={()=>router.back()}
      
      className="inline-flex h-9 w-9 items-center justify-center rounded-md  bg-background hover:bg-accent cursor-pointer"
      aria-label="Go back"
    >
      <ArrowLeft className="h-4 w-4" />
    </button>
  )
}