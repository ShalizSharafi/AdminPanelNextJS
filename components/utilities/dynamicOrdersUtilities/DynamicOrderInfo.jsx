import { formatDate } from '@/lib/utilsFunctions/formatDate'
import React from 'react'

export default function DynamicOrderInfo({orders}) {
       const labels = ['id','customer','date','status','total']

  return (
    <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
      {labels.map((val)=>{
       return(
               <div key={val}>
                  <p className="text-sm capitalize text-muted-foreground">{val}</p>
                 { val === 'date' ?  (<p className="text-sm font-medium">{formatDate(orders[val])}</p>) :(<p className="text-sm font-medium">{orders[val]}</p>)}
                </div>
       )
      })}
    </div>
  )
}




//val is eamil, phone, name, .... so basicLly user[email] = user.eamil in objects

 // <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
               
    //           </div>