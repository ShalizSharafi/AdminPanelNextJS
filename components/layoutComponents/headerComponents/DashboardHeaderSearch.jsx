import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import React from 'react'
import { Search } from 'lucide-react'

export default function DashboardHeaderSearch() {
  return (
    <InputGroup className={`w-2/3 h-10 rounded-3xl bg-searchbG outline-none has-[[data-slot=input-group-control]:focus-visible]:border-transparent has-[[data-slot=input-group-control]:focus-visible]:ring-0`}>
    <InputGroupAddon>
    <Search/>
    </InputGroupAddon>
    <InputGroupInput placeholder='Search...'/>
    </InputGroup>
  )
}
