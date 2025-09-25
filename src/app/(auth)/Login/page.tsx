'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { LoginSchema, LoginType } from '@/schema/auth.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import {signIn} from 'next-auth/react'


export default function Register() {

  
  const myForm = useForm<LoginType>({
    defaultValues:{
    email:'',
    password:''
    },
    resolver: zodResolver(LoginSchema),
    mode: 'all'
  })

  
  
  async function handleLogin(values:LoginType){

   const response = await signIn('credentials',{
    email: values.email,
    password: values.password,
    redirect:false,
    callbackUrl:'/'
   })
    
   if(response?.ok){
    toast.success('logged in successfully', { position:'top-right' , duration:2000})
   
    window.location.href='/'

   }else{
    toast.error(response?.error, { position:'top-right' , duration:2000})
   }
   
  }


  return <>
  
  <div className='w-1/2 mx-auto my-12'>
  <h1 className='text-3xl font-semibold my-6'>Login Now</h1>

  <Form {...myForm}>

   <form onSubmit={myForm.handleSubmit(handleLogin)} className='space-y-5'>

   {/* email */}
  <FormField
    control={myForm.control}
    name="email"
    render={({field}) => (
      <FormItem>
        <FormLabel className='text-lg'>Email:</FormLabel>
        <FormControl>
          <Input {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />



 {/* password */}
  <FormField
    control={myForm.control}
    name="password"
    render={({field}) => (
      <FormItem>
        <FormLabel className='text-lg'>Password:</FormLabel>
        <FormControl>
         <div>
          <Input {...field} type='password' />
         </div>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />


   <div className='flex justify-between items-center'>
  <Button className='bg-green-500'>Login</Button>
  <div className='flex gap-4'>
  <Link className='text-blue-500 underline' href={'/forgetPassword'}>Forget password</Link>
  <h3> Dont have an account ?<Link className='text-blue-500 underline' href={'/Register'}>Register Now</Link></h3>
  </div>

   </div>
   </form>
   
</Form>



  </div>
  
  
  </>
}
