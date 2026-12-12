import React from 'react'

export default function DynamicProductsSmallInfos({category,brandname,price,stock,rating}) {
  return (
    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">category</p>
                  <p className="text-sm font-medium">{category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">brand</p>
                 {brandname ? (<p className="text-sm font-medium">{brandname}</p>) : ('not mentioned')}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">price</p>
                  <p className="text-sm font-medium">{price}</p>
                </div>
                 <div>
                  <p className="text-sm text-muted-foreground">Stock</p>
                  <p className="text-sm font-medium">{stock}</p>
                </div> <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <p className="text-sm font-medium">{rating}</p>
                </div>
              </div>
  )
}
