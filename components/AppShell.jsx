import React from 'react'

export default function AppShell({children}) {
  return (
    <div>
       {/* page layout comes here  and inside admin->layout.js we call appshell and put {children} inside it */}
      {children}
    </div>
  )
}
