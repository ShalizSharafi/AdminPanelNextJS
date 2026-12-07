import React from 'react'
import { SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Select } from '@/components/ui/select'
import { SelectContent } from '@/components/ui/select'

export default function CustomeFiltering({table,bgcolor,textColor}) {
  return (
 <>
       <Select onValueChange={(value)=>{
        if(value === 'new') table.setSorting([{id:'created_at',desc:true}])
        if(value === 'old') table.setSorting([{id:'created_at',desc:false}])
       }}>
       <SelectTrigger className={`border-blackAwesome/20 text-white cursor-pointer ${bgcolor}`}>
              <SelectValue className={`text-white`} placeholder='Date'/>
       </SelectTrigger>
      
       <SelectContent >
       <SelectItem className={`${textColor}`} value="new">New</SelectItem>
      <SelectItem className={`${textColor}`} value="old">Old</SelectItem>       
       </SelectContent>    
       </Select> 
 </>    
  )
}
