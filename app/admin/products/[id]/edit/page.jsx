import EditMainLayout from '@/components/EditMainLayout/EditMainLayout'
import React, { Suspense } from 'react'

export async function DynamicEdit() {
  return (
    <EditMainLayout brand='apple'/>
  )
}


export default function page() {
  return (
    <Suspense fallback={<p>is loading...</p>}>
       <DynamicEdit/>
    </Suspense>
  )
}


