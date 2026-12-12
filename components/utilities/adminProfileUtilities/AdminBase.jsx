'use client'
import React, { useEffect, useState } from 'react'
import { Card,CardContent,CardHeader,CardTitle } from '@/components/ui/card'
import AdminPassword from './AdminPassword'
import AminPhotoUpload from './AminPhotoUpload'
import AdminPersonalInfoInputs from './AdminPersonalInfoInputs'
import { Separator } from '@/components/ui/separator'
import AdminProfileActions from './AdminProfileActions'
import { useAdminProfileStore } from '@/app/store/adminProfileStore'

export default function AdminBase() {
  const profile = useAdminProfileStore((state)=>state.profile)
  const updateProfile = useAdminProfileStore((state)=>state.updateProfile)
  const [formData,setFormData] = useState(profile)//formData contains a copy of the profile object

  useEffect(()=>{
    setFormData(profile)
  },[profile])

  const handleChange = (e)=>{
      setFormData({
        ...formData,
        [e.target.value] : [e.target.name]
      })
  }

  const handleSave = ()=>{
    updateProfile(formData)
  }

  const handleCancel = ()=>{
    setFormData(profile)
  }

  const handlePhotoChange = (e) => {
  const file = e.target.files[0]

  if (!file) return

  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif']

  if (!allowedTypes.includes(file.type)) {
    alert('Please select a JPG, PNG, or GIF image.')
    return
  }

  if (file.size > 3.1 * 1024 * 1024) {
    alert('Image size must be less than 3.1 MB.')
    return
  }

  const reader = new FileReader()

  reader.onloadend = () => {
    setFormData({
      ...formData,
      src: reader.result,
    })
  }

  reader.readAsDataURL(file)
}

  return(
       <>
        <Card className="rounded-2xl shadow-none">
              <CardHeader>
                <CardTitle className="text-lg">Personal Information</CardTitle>
              </CardHeader>
              <Separator/>
              <CardContent>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.5fr]">
                  <AminPhotoUpload src={formData.src} onChange={handlePhotoChange}/>
                  <AdminPersonalInfoInputs handleChange={handleChange} formData={formData} />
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
            <AdminProfileActions handleSave={handleSave}
        handleCancel={handleCancel}/>
              </CardContent>
            </Card>

       </>
  )
    
}
