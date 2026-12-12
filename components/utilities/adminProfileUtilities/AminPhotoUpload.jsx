'use client'
import React from 'react'
import { ImagePlus } from 'lucide-react'
import { Input } from '@/components/ui/input'

export default function AminPhotoUpload({src,onChange}) {
  return (
                 <label
                    htmlFor="user-photo"
                    className="flex min-h-72 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-6 text-center hover:bg-muted/50">
                      {src ? (<img src={src} alt="Profile preview" className="h-42 lg:h-56 w-42 lg:w-56 rounded-full object-cover"
        />):(<ImagePlus className="h-10 w-10" />)}
        <p className="font-medium">User Photo</p>
                    <p className="text-xs text-muted-foreground">
                      Allowed *.jpeg, *.jpg, *.png, *.gif
                      <br />
                      Max size of 3.1 MB
                    </p>
                    <Input id="user-photo" onChange={onChange} type="file" className="hidden" />
                  </label>
                    
  )
}
