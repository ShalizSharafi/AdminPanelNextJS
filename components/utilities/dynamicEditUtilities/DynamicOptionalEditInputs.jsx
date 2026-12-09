import React from 'react'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'

const floatingLabel =
  'absolute -top-2 left-5 z-10 bg-background px-1 text-xs text-primary'

const pillField = 'h-14 w-full rounded-full px-5'

export default function DynamicOptionalEditInputs({ category, brand }) {
  return (
    <>
      <div className="relative">
        <Label className={floatingLabel}>Category</Label>

        <Select>
          <SelectTrigger className={pillField}>
            <SelectValue placeholder={category} />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value={category}>{category}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="relative">
        <Label className={floatingLabel}>Brand</Label>

        <Select>
          <SelectTrigger className={pillField}>
            <SelectValue placeholder={brand || 'Not mentioned'} />
          </SelectTrigger>

          {brand && (
            <SelectContent>
              <SelectItem value={brand}>{brand}</SelectItem>
            </SelectContent>
          )}
        </Select>
      </div>
    </>
  )
}