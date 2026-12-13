import FormLayout from '@/components/formAuthComponents/FormLayout'


export const metadata = {
  title: 'Sign Up | Hourglass - Admin Dashboard',
}

export default function page() {
     
    const inputs = [
       {placeholder:'Name',type:'text', name:'name' }
      ,{placeholder:'Email',type:'email', name:'email'}
      ,{placeholder:'Password',type:'password', name:'password'}
      ,{placeholder:'Confirm Password',type:'password', name:'confirmPassword'}]
  return (
    <main className='w-full flex items-center justify-center p-5 min-h-screen lg:py-10 lg:px-0 bg-brandBlue'>
      <FormLayout src='/formPics/signupPic.webp' alt='image' title='sign up' titleInfo='First Create our platform? Sign up in with seconds.' inputs={inputs} btnAction='sign up' text='I already have an account?' option='sign in' href='/' span='or' formType='signUp'/>
    </main>
      
 
  )
}
