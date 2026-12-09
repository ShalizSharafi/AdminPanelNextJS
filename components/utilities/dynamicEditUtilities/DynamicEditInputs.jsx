import React from 'react'
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const floatingLabel =
  "absolute -top-2 left-5 z-10 bg-background px-1 text-xs text-primary";
  const pillField = "h-14 w-full rounded-full px-5";
export default function DynamicEditInputs() {
       const labels = ['Product Name','Slug']
  
    {labels.map((val)=>{
       return (
             <div key={val}>
              <div className="relative">
                <Label htmlFor="name" className={floatingLabel}>
                 {val}
                </Label>
                <Input id={val} placeholder="Product Name" className={pillField} />
       </div>
             </div>
       )
    })}
  
}
