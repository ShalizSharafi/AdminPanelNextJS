import React from 'react'
import FormLayout from '@/components/formAuthComponents/FormLayout'

export const metadata = {
  title: 'Sign In | Hourglass - Admin Dashboard',
}

export default function page() {
  const inputs = [
    {name:'email',type:'email',placeholder:'Email'},
    {name:'password',type:'password',placeholder:'Password'}
  ]
  return (
    <FormLayout src='/formPics/signinPic.webp' alt='image' title='Welcome Back' titleInfo='Log in with your email and password to access the admin panel.' inputs={inputs} btnAction='sign in' text={`Don't have an account?`} option='sign up' href='/signUp' span='or' formType='signIn'/>
  )
}



// https://sellzy-dashboard-next.netlify.app/signin