import React from 'react'

export default function DynamicProductsDescription({shortdesc}) {
  return (
    <div>
                <h4 className="mb-1 text-sm font-medium text-muted-foreground">
                  Short Description
                </h4>
                <p className="text-sm">
                  {shortdesc}
                </p>
  </div>
  )
}
