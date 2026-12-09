import React from 'react'
import { Card,CardContent,CardHeader,CardTitle } from '@/components/ui/card'
import AdminPersonalInfoInputs from './AdminPersonalInfoInputs'
import AdminPassword from './AdminPassword'
import AdminProfileActions from './AdminProfileActions'
import AminPhotoUpload from './AminPhotoUpload'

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
                  <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                    <AdminPersonalInfoInputs/>
                  </div>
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
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <AdminPassword/>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-3">
             <AdminProfileActions/>
            </div>
       </>
  )
    
}
