'use client'
import React from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useAdminProfileStore } from '@/app/store/adminProfileStore'

const floatingLabel ="absolute -top-2 left-5 z-10 bg-background px-1 text-xs text-primary"
const pillField = "h-14 w-full rounded-full px-5"


export default function AdminPersonalInfoInputs() {
       const profile = useAdminProfileStore((state)=>state.profile)
      const labels = [
    { label: 'Name', name: 'name' },
    { label: 'Email', name: 'email' },
    { label: 'Phone', name: 'phone' },
  ]
       return(
              <div className="flex flex-wrap *:w-1/3 *:grow gap-5 content-center  ">
                     {labels.map((val)=>{
              return(
                     <div key={val.name} className="relative">
                     <Label htmlFor={val.name} className={floatingLabel}>
                                             {val.label}
                     </Label>
<Input id={val.name} placeholder={val.label} className={pillField} defaultValue={profile[val.name]} name={val.name} />
                                         </div>
              )
       })}
                  </div>
       )
}


