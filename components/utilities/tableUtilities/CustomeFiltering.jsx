import React from 'react'
import { SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Select } from '@/components/ui/select'
import { SelectContent } from '@/components/ui/select'

export default function CustomeFiltering({table}) {
  return (
 <>
       <Select onValueChange={(value)=>{
        if(value === 'new') table.setSorting([{id:'created_at',desc:true}])
        if(value === 'old') table.setSorting([{id:'created_at',desc:false}])
       }}>
       <SelectTrigger className={`border-blackAwesome/20 cursor-pointer`}>
              <SelectValue className={`text-blackAwesome`} placeholder='Date'/>
       </SelectTrigger>
      
       <SelectContent>
       <SelectItem value="new">New</SelectItem>
      <SelectItem value="old">Old</SelectItem>       
       </SelectContent>    
       </Select> 
 </>    
  )
}
