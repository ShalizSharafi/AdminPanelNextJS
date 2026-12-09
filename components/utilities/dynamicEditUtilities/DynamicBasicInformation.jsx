import React from 'react'
import { Card } from '@/components/ui/card'
import { CardHeader } from '@/components/ui/card'
import { CardTitle } from '@/components/ui/card'
import DynamicEditInputs from './DynamicEditInputs'
import DynamicOptionalEditInputs from './DynamicOptionalEditInputs'
import DynamicEditTextArea from './DynamicEditTextArea'
import DynamicEditUpload from './DynamicEditUpload'
import DynamicEditSave from './DynamicEditSave'
import { CardContent } from '@/components/ui/card'

export default function DynamicBasicInformation({brand,category}) {
  return (
       <>
        <Card className="rounded-2xl shadow-none">
              {/* header */}
          <CardHeader>
            <CardTitle className="text-lg">Basic Information</CardTitle>
          </CardHeader>
          {/* inputs  + text area */}
          <CardContent>
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
              <DynamicEditInputs/>
              <DynamicOptionalEditInputs category={category} brand={brand}/>
              <DynamicEditTextArea/>
            </div>
          </CardContent>
          
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Basic Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2">
              <DynamicEditUpload/>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="flex justify-end gap-3">
          <DynamicEditSave/>
            </div>
          </CardContent>
        </Card>
       </>
  )
}
