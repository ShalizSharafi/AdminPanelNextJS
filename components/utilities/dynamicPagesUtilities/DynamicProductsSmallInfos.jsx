import React from 'react'

export default function DynamicProductsSmallInfos({category,brandname}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">category</p>
                  <p className="text-sm font-medium">{category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">brand</p>
                 {brandname ? (<p className="text-sm font-medium">{brandname}</p>) : ('not mentioned')}
                </div>
              </div>
  )
}
