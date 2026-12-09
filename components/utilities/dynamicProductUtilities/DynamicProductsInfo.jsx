import React from 'react'
import { Badge } from '@/components/ui/badge'

export default function DynamicProductsInfo({category,productname}) {
  return (
   <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold">{productname}</h3>
                <Badge variant="secondary">{category}</Badge>
              </div>
  )
}
