'use client'
import React, { useState } from 'react'
import { Input } from '@/components/ui/input'
import { useEffect } from 'react'

const pillField = "h-14 w-full rounded-full px-5"

export default function AdminPassword({onValidate,reset}) {
       const placeHolders = [
    { label: 'Old Password', name: 'oldPassword' },
    { label: 'New Password', name: 'newPassword' },
    { label: 'Confirm Password', name: 'confirmPassword' },
  ]

      const [password,setPassword] = useState({
        oldPassword:'',
        newPassword:'',
        confirmPassword:''
      })

      const handleChange = (e)=>{
        setPassword({
          ...password,
          [e.target.name] : e.target.value,
        })
      }

      React.useEffect(() => {
  setPassword({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  setErrors({})
}, [reset])

      const [errors, setErrors] = useState({})


  const validatePasswords = () => {
  const newErrors = {}

  const allEmpty = Object.values(password).every((value) => !value)

  if (allEmpty) {
    setErrors({})
    return true
  }

  if (!password.oldPassword) {
    newErrors.oldPassword = 'Old password is required'
  }

  if (password.newPassword.length < 8) {
    newErrors.newPassword = 'At least 8 characters required'
  }

  if (password.confirmPassword !== password.newPassword) {
    newErrors.confirmPassword = 'Passwords do not match'
  }

  setErrors(newErrors)

  return Object.keys(newErrors).length === 0
}

useEffect(() => {
  onValidate(() => validatePasswords)
}, [password])

      return(
         <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {placeHolders.map((val)=>{
              return(
                    <React.Fragment key={val.name}>
                      <Input
                    type="password"
                    placeholder={val.label}
                    onChange={handleChange}
                    value={password[val.name]}
                    className={pillField}
                    name={val.name}
                  />

                  {errors[val.name] && (
    <p className="text-xs text-red-300 px-3">
      {errors[val.name]}
    </p>
  )}
                    </React.Fragment>
              )
       })}       
          </div>
      )   
}
