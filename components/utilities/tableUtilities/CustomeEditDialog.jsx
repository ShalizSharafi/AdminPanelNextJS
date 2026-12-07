'use client'

import React from 'react'
import {Dialog,DialogContent,DialogHeader,DialogTitle,
} from '@/components/ui/dialog'

export default function CustomeEditDialog({ row, open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Category</DialogTitle>
        </DialogHeader>

        <p>{row?.original.name}</p>
      </DialogContent>
    </Dialog>
  )
}