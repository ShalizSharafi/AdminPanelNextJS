import React from 'react'
import { CardHeader } from '@/components/ui/card'
import { CardTitle } from '@/components/ui/card'
import { CardContent } from '@/components/ui/card'
import { ImagePlus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'


export default function DynamicEditUpload() {
  return (
      
           
             <label
                htmlFor="cover"
                className="flex h-56 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-6 text-center hover:bg-muted/50"
              >
                <ImagePlus className="h-10 w-10" />
                <p className="font-medium">Upload photo</p>
                <p className="text-xs text-muted-foreground">
                  Allowed *.jpeg, *.jpg, *.png, *.gif
                  <br />
                  Max size of 3.1 MB
                </p>
                <Input id="cover" type="file" className="hidden" />
              </label>
          
        
  )
}
