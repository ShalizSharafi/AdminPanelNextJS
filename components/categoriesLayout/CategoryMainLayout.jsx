import React from 'react'

///the data comes inside the layout
export default function CategoryMainLayout({categories}) {
  return(
    <div>
      {categories.map((val)=>{
        return(
          <div key={val.id}>{val.name}</div>
        )
      })}
    </div>
  )
}




