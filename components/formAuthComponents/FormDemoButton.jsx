import React from 'react'
import Link from 'next/link'

export default function FormDemoButton({href,DemoButtonText}) {
  return (
    <Link href={href} className={`w-1/3 grow py-2 rounded-4xl  flex items-center justify-center border-[0.5px] text-foreground/50 border-foreground/20 hover:text-white font-bold hover:bg-foreground/20 duration-400`}>
       {DemoButtonText}
    </Link>
  )
}
