
import AppShell from './AppShell'
import React from 'react'

export default function AdminLayout({children}) {
  return (
    <div className='bg-white w-full min-h-screen'>
     <AppShell>
       {children}
     </AppShell>
    </div>
  )
}