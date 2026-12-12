import React from 'react'
import Link from 'next/link'

export default function DynamicProductsSmallInfos({category,brandname,price,stock,rating}) {
  return (
    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3">
                <div>
                  <p  className="text-sm text-muted-foreground">category</p>
                  <Link  href={`/admin/categories/related-products/${category
    .toLowerCase()
    .replace(/\s+/g, '-')}`} className="text-sm font-medium hover:underline hover:text-blue-300">{category}</Link>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">brand</p>
                 {brandname ? (<Link  href={`/admin/brands/${brandname}`} className="text-sm font-medium hover:underline hover:text-blue-300">{brandname}</Link>) : ('not mentioned')}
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
