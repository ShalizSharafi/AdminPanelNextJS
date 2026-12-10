import React from 'react'
import { Badge } from '@/components/ui/badge'

export default function DynamicUserInfo({orderCount,user}) {
  return (
   <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold">{user.name}</h3>
                <Badge variant="secondary">{orderCount}</Badge>
              </div>
  )
}
