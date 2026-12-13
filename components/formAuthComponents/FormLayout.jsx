'use client'
import FormHeader from './FormHeader'
import FormTopPicture from './FormTopPicture'
import { Card } from '../ui/card'
import FormTitle from './FormTitle'
import FormContentTop from './FormContentTop'
import FormContent from './FormContent'
import FormInput from './FormInput'
import FormTerms from './FormTerms'
import FormSubmitButton from './FormSubmitButton'
import FormFooter from './FormFooter'
import FormSpan from './FormSpan'
import FormDemoButton from './FormDemoButton'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signInRules, signUpRules } from '@/app/validation/authSchema'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function FormLayout({src,alt,title,titleInfo,inputs,btnAction,text,option,href,span,formType}) {
  // const initialValues = {} 
  // inputs.forEach((input)=>{
  //     initialValues[input.name] = '' //which is the same as {userName:'',password:'',email:'',confirm:''} , these keys are the things inside name attribute. the [] makes it dynamic.
  // })

  // const [values,setValue] = useState(initialValues) 
  // const [values,setValue] = useState( {userName:'',password:'',email:'',confirm:''}) 
  //
  let rules

   if(formType === 'signIn') rules = signInRules
    else rules = signUpRules

  const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm({
    resolver:zodResolver(rules)
  }) ///this contains React Hook Form's `errors`, here errors are based on zod's rules. isSubmitting is provided by React Hook Form. We don't create it with useState

  const [authError,setAuthError] = useState('') //Supabase's `error` for authentication errors

  // const handleChange = (e)=>{
  //   setValue({...values,[e.target.name]:e.target.value})
  // }

  const router = useRouter()

 const onSubmit = async (data)=>{
  ///signup side
  if(formType === 'signUp'){
    // /supbase
    const {data: userData, error} = await supabase.auth.signUp({
      email : data.email,
      password : data.password,
      options:{
        data:{
          role:'user'
        }
      }
    }) ///userdata gives us session,user and errors

    console.log(userData)
    console.log(error)
    ////check the role
    if(!error){
      router.push('/welcome')
      setAuthError('')
    }else{
      setAuthError(error.message)
    }
  }else{
    ///SIGNIN side
    // supaBase
    const {data:userData , error} = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password
    })
    console.log(userData)
    console.log(error)
    ///check the role
     if(!error) {
      setAuthError('')
      const role = userData.user.user_metadata.role
      console.log('role:', role)

      if(role === 'user'){
        router.push('/welcome')
      }else if(role === 'admin'){
        router.push(`/admin`)
      }
    }else{
      setAuthError(error.message)
    }
  }
 }




  return (
    <Card className='w-full md:w-4/5 lg:w-2/5 flex flex-wrap p-5! !lg:p-8 rounded-2xl bg-white '>
      <FormHeader/>
      <FormTopPicture src={src} alt={alt}/>
      {/* other parts of the form come here  */}
      <FormTitle title={title} titleInfo={titleInfo}/>
      <FormContentTop/>
      {/* /////or//// */}
      <FormSpan span={span}/>
      <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-wrap gap-5 '>
        <FormContent>
          {inputs.map((val)=> <FormInput key={val.name} placeholder={val.placeholder}  type={val.type} {...register(val.name)}  error={errors[val.name]?.message} />)} 
          {/* //// errors[val.name] could be like errors.email and the ?. means if we have given it a message */}
        </FormContent>
        <FormTerms register={register} error={errors.terms?.message}/>
        {authError && <p className='w-full flex items-center justify-start text-red-600'>{authError}</p>}
        <FormSubmitButton btnAction={btnAction} href={href} isSubmitting={isSubmitting}/>
      </form>
      {title === 'Welcome Back' && (<FormSpan title={title} span='Demo Logins'/>)}

      {title === 'Welcome Back' && (
  <div className='w-full flex items-center gap-5'>
    <button
      type="button"
      onClick={async () => {
        setAuthError('')

        const { data ,error } = await supabase.auth.signInAnonymously()

        console.log('Anonymous login:', data)
console.log('Anonymous login error:', error)

        if (error) {
          setAuthError(error.message)
          return
        }

        router.push('/admin')
      }}
      className='w-full grow py-2 rounded-4xl flex items-center justify-center border-[0.5px] text-foreground/50 border-foreground/20 hover:text-white font-bold hover:bg-foreground/20 duration-400'
    >
      Admin Demo
    </button>
  </div>
)}

      <FormFooter text={text} option={option} href={href}/>
    </Card>
  )
}
