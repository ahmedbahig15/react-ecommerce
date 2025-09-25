'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { RegisterSchema, RegisterType } from '@/schema/auth.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'




export default function Register() {

  const router = useRouter()
  
  const myForm = useForm<RegisterType>({
    defaultValues:{
    name: "",
    email:"",
    password:"",
    rePassword:"",
    phone:""
    },
    resolver: zodResolver(RegisterSchema),
    mode: 'all'
  })

  
  
  async function handleRegister(values:RegisterType){

    const loadingId = toast.loading('loading...', {position:'top-center'})
   
   try {
     const option = {
      url:'https://ecommerce.routemisr.com/api/v1/auth/signup',
      method:'POST',
      data:values
    }
    const {data} = await axios.request(option)
     
     if(data.message == 'success') {
       toast.success('account created successfully' , {position:'top-center' , duration:2000})
       router.push('/Login')
     }

   } catch (error:any) {
     toast.success(error?.response?.data?.message , {position:'top-center' , duration:2000})

   }finally{
    toast.dismiss(loadingId)
   }
    
    
  }


  return <>
  
  <div className='w-1/2 mx-auto my-12'>
  <h1 className='text-3xl font-semibold my-6'>Register Now:</h1>

  <Form {...myForm}>

   <form onSubmit={myForm.handleSubmit(handleRegister)} className='space-y-5'>
    {/* name */}
  <FormField
    control={myForm.control}
    name="name"
    render={({field}) => (
      <FormItem>
        <FormLabel className='text-lg'>Name:</FormLabel>
        <FormControl>
          <Input {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />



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



 {/* rePassword */}
  <FormField
    control={myForm.control}
    name="rePassword"
    render={({field}) => (
      <FormItem>
        <FormLabel className='text-lg'>Confirm Password:</FormLabel>
        <FormControl>
          <Input {...field} type='password' />
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />



   {/* phone */}
  <FormField
    control={myForm.control}
    name="phone"
    render={({field}) => (
      <FormItem>
        <FormLabel className='text-lg'>Phone:</FormLabel>
        <FormControl>
          <Input {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />


  <Button className='bg-green-500'>Register</Button>
   </form>
   
</Form>



  </div>
  
  
  </>
}
