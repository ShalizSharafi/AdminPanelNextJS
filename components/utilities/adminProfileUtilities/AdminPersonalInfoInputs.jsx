import React from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

const floatingLabel ="absolute -top-2 left-5 z-10 bg-background px-1 text-xs text-primary"
const pillField = "h-14 w-full rounded-full px-5"


export default function AdminPersonalInfoInputs() {
       const labels = ['Name','Last Name','Email','Phone']
       return(
              <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                     {labels.map((val)=>{
              return(
                     <div key={val} className="relative">
                     <Label htmlFor={val} className={floatingLabel}>
                                             {val}
                     </Label>
<Input id={val} placeholder={val} className={pillField} />
                                         </div>
              )
       })}
                  </div>
       )
}


