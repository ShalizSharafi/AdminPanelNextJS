import EditMainLayout from '@/components/EditMainLayout/EditMainLayout'
import React, { Suspense } from 'react'

export async function DynamicEdit() {
  return (
    <div className='mt-20 w-full min-h-screen bg-blackAwesome/10 flex flex-wrap p-5 '>
            <EditMainLayout brand='apple'/>
    </div>
  )
}


export default function page() {
  return (
    <Suspense fallback={<p>is loading...</p>}>
       <DynamicEdit/>
    </Suspense>
  )
}


