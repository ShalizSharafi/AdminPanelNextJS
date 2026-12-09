import React from 'react'
import { CardHeader } from '@/components/ui/card'
import { CardTitle } from '@/components/ui/card'
import { CardContent } from '@/components/ui/card'
import { ImagePlus } from 'lucide-react'
import { Input } from '@/components/ui/input'


export default function DynamicEditUpload() {
  return (
      <Card className="rounded-2xl shadow-none">
          <CardHeader>
            <CardTitle className="text-lg">Media</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
             <label
                htmlFor="cover"
                className="flex h-56 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed p-6 text-center hover:bg-muted/50"
              >
                <ImagePlus className="h-10 w-10" />
                <p className="font-medium">Upload Cover photo</p>
                <p className="text-xs text-muted-foreground">
                  Allowed *.jpeg, *.jpg, *.png, *.gif
                  <br />
                  Max size of 3.1 MB
                </p>
                <Input id="cover" type="file" className="hidden" />
              </label>
            </div>
          </CardContent>
        </Card>
  )
}
