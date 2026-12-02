import z from "zod"

export const signUpRules = z.object({
       name:z.string().min(2),
       email:z.string().email('Please enter a valid email address'),
       password:z.string().min(8,'Password must be at least 8 characters').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,'Password must contain uppercase, lowercase, number, and special character'),
       confirmPassword:z.string(),
       terms:z.literal(true,{
              error:'you must accept the terms and conditions'
       }) //So Zod will only accept the form if the checkbox value is true.
}).refine((data)=>data.password === data.confirmPassword, {
       message:'Passwords do not match',
       path:['confirmPassword']
})

export const signInRules = z.object({
       email:z.string().email('Please enter a valid email'),
       password:z.string().min(8,'Password must be atleast 8 characters'),
       terms:z.literal(true,{
              error:'you must accept the terms and conditions'
       })
})