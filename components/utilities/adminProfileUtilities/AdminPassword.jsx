import React from 'react'
import { Input } from '@/components/ui/input'

const pillField = "h-14 w-full rounded-full px-5"

export default function AdminPassword() {
       const placeHolders = ['old Password','new Password','confirm Password',]

      return(
         <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {placeHolders.map((val)=>{
              return(
                    <React.Fragment key={val}>
                      <Input
                    type="password"
                    placeholder={val}
                    className={pillField}
                  />
                    </React.Fragment>
              )
       })}       
          </div>
      )   
}
