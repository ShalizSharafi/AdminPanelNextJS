import React from 'react'

export default function DynamicOrderInfo({orderItems}) {
       const labels = ['OrderId','Customer','Date','Status','Total']

  return (
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
      {labels.map((val)=>{
       return(
               <div key={val}>
                  <p className="text-sm capitalize text-muted-foreground">{val}</p>
                  <p className="text-sm font-medium">{orderItems[val]}</p>
                </div>
       )
      })}
    </div>
  )
}




//val is eamil, phone, name, .... so basicLly user[email] = user.eamil in objects

 // <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
               
    //           </div>