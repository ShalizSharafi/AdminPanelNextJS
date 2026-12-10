import React from 'react'

export default function DynamicUserDetails({user}) {
  const labels = ['email','phone','gender','city','state','country','postal_code','created_at']
  return(
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
      {labels.map((val)=>{
      return(
               <div key={val}>
                  <p className="text-sm capitalize text-muted-foreground">{val}</p>
                  <p className="text-sm font-medium">{user[val]}</p>
                </div>
      )
  })}
    </div>
  )
}


//val is eamil, phone, name, .... so basicLly user[email] = user.eamil in objects

 // <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
               
    //           </div>