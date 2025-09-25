'use client'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { VerifySchema, VerifyType } from '@/schema/auth.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'



export default function Register() {

  const router = useRouter()
  
  const myForm = useForm<VerifyType>({
    defaultValues:{
    resetCode:'',
    },
    resolver: zodResolver(VerifySchema),
    mode: 'all'
  })

  
  
  async function handleForget(values:VerifyType){

    const loadingId = toast.loading('loading...', {position:'top-center'})
   console.log('pass');
   
   try {
     const option = {
      url:'https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode',
      method:'POST',
      data:values
    }
    const {data} = await axios.request(option)
     
       toast.success('code verifed' , {position:'top-center' , duration:2000})
       router.push('/resetPassword')

   } catch (error:any) {
     toast.success(error?.response?.data?.message , {position:'top-center' , duration:2000})

   }finally{
    toast.dismiss(loadingId)
   }
    
    
  }


  return <>
  
  <div className='w-1/2 mx-auto my-12'>
  <h1 className='text-3xl font-semibold my-6'>Verify code:</h1>

  <Form {...myForm}>

   <form onSubmit={myForm.handleSubmit(handleForget)} className='space-y-5'>

   {/* email */}
  <FormField
    control={myForm.control}
    name="resetCode"
    render={({field}) => (
      <FormItem>
        <FormLabel className='text-lg'>reset Code:</FormLabel>
        <FormControl>
          <Input {...field}/>
        </FormControl>

        <FormMessage />
      </FormItem>
    )}
  />




  <Button className='bg-green-600'>Verify</Button>
   </form>
   
</Form>



  </div>
  
  
  </>
}

