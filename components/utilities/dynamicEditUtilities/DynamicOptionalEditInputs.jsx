import React from 'react'
import { Label } from '@/components/ui/label';
import { Select,SelectTrigger, SelectValue,SelectContent,SelectItem} from '@/components/ui/select';


const floatingLabel =
  "absolute -top-2 left-5 z-10 bg-background px-1 text-xs text-primary";
  const pillField = "h-14 w-full rounded-full px-5";

export default function DynamicOptionalEditInputs({brand}) {
       const lables = ['category','brand']
       const values = [category,brand]
        
  {lables.map((val,i)=>{
        values[i] = brand
       return(
              <div key={val} className="relative">
                <Label className={floatingLabel}>{val}</Label>
                <Select>
                  <SelectTrigger className={pillField}>
                    <SelectValue placeholder={val} />
                  </SelectTrigger>
                  <SelectContent>
                    {/* TODO: map your categories */}
                    <SelectItem value={brand}>{brand}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
       )
  })}
}
