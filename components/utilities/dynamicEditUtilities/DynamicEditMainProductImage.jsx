import React from 'react'

export default function DynamicEditMainProductImage() {
  return (
    <div className="shrink-0">
              {/* TODO: swap for next/image if you want optimization */}
              <img
                src="/placeholder.png"
                alt="Product"
                className="h-48 w-48 rounded-lg border object-cover"
              />
            </div>
  )
}
