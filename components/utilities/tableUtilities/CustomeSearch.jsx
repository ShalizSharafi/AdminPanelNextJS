'use client'
import React from 'react'
import { InputGroup } from '@/components/ui/input-group'
import { InputGroupAddon } from '@/components/ui/input-group'
import { InputGroupInput } from '@/components/ui/input-group'
import { Search } from 'lucide-react'

export default function CustomeSearch({table,topic,borderColor,strokecolor}) {
  return (
    <InputGroup className={`w-3/4 lg:w-1/2 h-10 text-blackAwesome placeholder:text-blackAwesome rounded-3xl bg-searchbG outline-none has-[[data-slot=input-group-control]:focus-visible]:border-transparent has-[[data-slot=input-group-control]:focus-visible]:ring-0 border-[0.2px] ${borderColor}`}>
    <InputGroupAddon>
    <Search stroke={strokecolor}/>
    </InputGroupAddon>
    <InputGroupInput placeholder={`search ${topic} ...`} onChange={(event)=>table.setGlobalFilter(event.target.value)} value={table.getState().globalFilter ?? ''}/>
    </InputGroup>
  )
}
