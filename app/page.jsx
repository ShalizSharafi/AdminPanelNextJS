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
    <main className='w-full flex items-center justify-center p-5 min-h-screen lg:py-10 lg:px-0 bg-brandBlue'>
      <FormLayout src='/formPics/signinPic.webp' alt='image' title='Welcome Back' titleInfo='Log in with your email and password to access the admin panel.' inputs={inputs} btnAction='sign in' text={`Don't have an account?`} option='sign up' href='/signUp' span='or' formType='signIn'/>
    </main>
  )
}



// https://sellzy-dashboard-next.netlify.app/signin