import React from 'react'

export default function ProductDetailsImage({src}) {
  return (
    <figure className="shrink-0">
              <img
                src={src}
                alt="Product"
                className="h-32 w-32 lg:h-48 lg:w-48 rounded-lg border object-cover"
              />
            </figure>
  )
}

