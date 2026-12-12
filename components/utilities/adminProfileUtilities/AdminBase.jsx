import React from 'react'
import { Card,CardContent,CardHeader,CardTitle } from '@/components/ui/card'
import AdminPassword from './AdminPassword'
import AdminProfileActions from './AdminProfileActions'
import AminPhotoUpload from './AminPhotoUpload'
import AdminPersonalInfoInputs from './AdminPersonalInfoInputs'

export default function AdminBase() {
  return(
       <>
        <Card className="rounded-2xl shadow-none">
              <CardHeader>
                <CardTitle className="text-lg">Personal Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.5fr]">
                  {/* ---- User photo upload ---- */}
                  <AminPhotoUpload/>
                  {/* ---- END: User photo upload ---- */}

                  {/* ---- Personal fields (2 columns) ---- */}
                    <AdminPersonalInfoInputs/>
                  {/* ---- END: Personal fields ---- */}
                </div>
              </CardContent>
            </Card>
    {/* /////passwords */}
               <Card className="rounded-2xl shadow-none">
              <CardHeader>
                <CardTitle className="text-lg">Password</CardTitle>
              </CardHeader>
              <CardContent>
                {/* No floating labels here — placeholders only, like the demo */}
               <AdminPassword/>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-3">
             <AdminProfileActions/>
            </div>
       </>
  )
    
}
