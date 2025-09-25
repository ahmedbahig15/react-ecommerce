'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { ResetSchema, ResetType } from '@/schema/auth.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'



export default function Register() {

  const router = useRouter()
  
  const myForm = useForm<ResetType>({
    defaultValues:{
    email:'',
    newPassword:''
    },
    resolver: zodResolver(ResetSchema),
    mode: 'all'
  })

  
  
  async function handleForget(values:ResetType){

    const loadingId = toast.loading('loading...', {position:'top-center'})
   console.log('pass');
   
   try {
     const option = {
      url:'https://ecommerce.routemisr.com/api/v1/auth/resetPassword',
      method:'PUT',
      data:values
    }
    const {data} = await axios.request(option)
     
       toast.success('password changed successfully' , {position:'top-center' , duration:2000})
       router.push('/Login')

   } catch (error:any) {
     toast.error(error?.response?.data?.message || 'An error occurred', {position:'top-center', duration:2000})

   }finally{
    toast.dismiss(loadingId)
   }
    
    
  }


  return <>
  
  <div className='w-1/2 mx-auto my-12'>
  <h1 className='text-3xl font-semibold my-6'>Reset password:</h1>

  <Form {...myForm}>

   <form onSubmit={myForm.handleSubmit(handleForget)} className='space-y-5'>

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

   {/* newPassword */}
  <FormField
    control={myForm.control}
    name="newPassword"
    render={({field}) => (
      <FormItem>
        <FormLabel className='text-lg'>new Password:</FormLabel>
        <FormControl>
          <Input {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />




  <Button className='bg-green-600'>Sumbit</Button>
   </form>
   
</Form>



  </div>
  
  
  </>
}


