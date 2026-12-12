'use client'
import { Button } from '@/components/ui/button'
import React from 'react'

export default function AdminProfileActions({handleCancel,handleSave}) {
      return(<div className='flex justify-end gap-3 mt-5'>
        <Button  type="button"
        variant="outline"
        onClick={handleCancel}
        className="rounded-full px-6">cancel</Button>
        <Button  type="button"
        variant="outline"
        onClick={handleSave}
        className="rounded-full px-6">save</Button>
      </div>)
}
