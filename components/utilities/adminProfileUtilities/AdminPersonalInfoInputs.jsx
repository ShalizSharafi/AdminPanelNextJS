import React from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

const floatingLabel ="absolute -top-2 left-5 z-10 bg-background px-1 text-xs text-primary"
const pillField = "h-14 w-full rounded-full px-5"


export default function AdminPersonalInfoInputs() {
       const labels = ['Name','Last Name','Email','Phone']
       {labels.map((val)=>{
              return(
                     <div className="relative">
                                           <Label htmlFor="full-name" className={floatingLabel}>
                                             Full name
                                           </Label>
                                           <Input id="full-name" placeholder="Full name" className={pillField} />
                                         </div>
              )
       })}
}
