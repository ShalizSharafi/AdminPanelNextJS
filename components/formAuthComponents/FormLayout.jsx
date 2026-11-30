'use client'
import FormHeader from './FormHeader'
import FormTopPicture from './FormTopPicture'
import { Card } from '../ui/card'
import FormTitle from './FormTitle'
import FormContentTop from './FormContentTop'
import FormContent from './FormContent'
import FormInput from './FormInput'
// import { useState } from 'react'
import FormTerms from './FormTerms'
import FormSubmitButton from './FormSubmitButton'
import FormFooter from './FormFooter'
import FormSpan from './FormSpan'
import FormDemoButton from './FormDemoButton'
import { useForm } from 'react-hook-form'

export default function FormLayout({src,alt,title,titleInfo,inputs,btnAction,text,option,href,span}) {
  // const initialValues = {} 
  // inputs.forEach((input)=>{
  //     initialValues[input.name] = '' //which is the same as {userName:'',password:'',email:'',confirm:''} , these keys are the things inside name attribute. the [] makes it dynamic.
  // })

  // const [values,setValue] = useState(initialValues) 
  // const [values,setValue] = useState( {userName:'',password:'',email:'',confirm:''}) 
  //


  const {register,handleSubmit} = useForm()

  // const handleChange = (e)=>{
  //   setValue({...values,[e.target.name]:e.target.value})
  // }

  const onSubmit = (data)=>{
    console.log(data)
  }
  return (
    <Card className='w-full md:w-3/5 lg:w-2/5 flex flex-wrap p-5! !lg:p-8 rounded-2xl bg-white '>
      <FormHeader/>
      <FormTopPicture src={src} alt={alt}/>
      {/* other parts of the form come here  */}
      <FormTitle title={title} titleInfo={titleInfo}/>
      <FormContentTop/>
      {/* /////or//// */}
      <FormSpan span={span}/>
      <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-wrap gap-5 '>
        <FormContent>
          {inputs.map((val)=> <FormInput key={val.name} placeholder={val.placeholder}  type={val.type} {...register(val.name)} />)}
        </FormContent>
        <FormTerms/>
        <FormSubmitButton btnAction={btnAction} href={href}/>
      </form>
      {title === 'Welcome Back' && (<FormSpan title={title} span='Demo Logins'/>)}

      {title === 'Welcome Back' && (
        <div className='w-full flex items-center gap-5 '>
          {['Admin Demo','Seller Demo'].map((item)=> <FormDemoButton key={item} href='/admin' DemoButtonText={item}/>)}
        </div>
      )}

      <FormFooter text={text} option={option} href={href}/>
    </Card>
  )
}
