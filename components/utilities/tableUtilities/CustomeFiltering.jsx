import React from 'react'
import { SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Select } from '@/components/ui/select'
import { SelectContent } from '@/components/ui/select'

export default function CustomeFiltering() {
  return (
 <>
       <Select>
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
