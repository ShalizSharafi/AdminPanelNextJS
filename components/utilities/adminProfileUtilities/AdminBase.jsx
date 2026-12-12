import React from 'react'
import { Card,CardContent,CardHeader,CardTitle } from '@/components/ui/card'
import AdminPassword from './AdminPassword'
import AminPhotoUpload from './AminPhotoUpload'
import AdminPersonalInfoInputs from './AdminPersonalInfoInputs'
import { Separator } from '@/components/ui/separator'
import AdminProfileActions from './AdminProfileActions'
export default function AdminBase() {
  return(
       <>
        <Card className="rounded-2xl shadow-none">
              <CardHeader>
                <CardTitle className="text-lg">Personal Information</CardTitle>
              </CardHeader>
              <Separator/>
              <CardContent>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.5fr]">
                  <AminPhotoUpload/>

                    <AdminPersonalInfoInputs/>
                </div>
              </CardContent>
            </Card>
    {/* /////passwords */}
               <Card className="rounded-2xl shadow-none mt-5">
              <CardHeader>
                <CardTitle className="text-lg">Password</CardTitle>
              </CardHeader>
              <Separator/>
              <CardContent>
               <AdminPassword/>
            <AdminProfileActions/>
              </CardContent>
            </Card>

       </>
  )
    
}
