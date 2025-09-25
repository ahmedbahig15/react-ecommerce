'use client'
import addProductToCart from '@/api/cart.api';
import { Button } from '@/components/ui/button'
import { CartContext } from '@/Context/Cart.Context';
import { useRouter } from 'next/navigation';
import React, { useContext, useState } from 'react'
import { toast } from 'sonner';

export default function MyButton({id}:{id:string}) {

  const [isLoading , setIsLoading] = useState(false)
  const context = useContext(CartContext)
  const router = useRouter()
 
   async function handleAddToCart(){
    try {
      setIsLoading(true)
    const data = await addProductToCart(id)

    if(data.status == 'success'){
        toast.success(data.message , {position:'top-right' , duration:2000})
        context?.handleCart()
    }
    
  } catch (error:any) {
      toast.error(error?.message , {position:'top-right' , duration:2000})
      router.push('/Login')
    }finally{
      setIsLoading(false)
    }
   }

  return <>
  
  <Button disabled={isLoading} onClick={handleAddToCart} className='bg-blue-500 w-full disabled:bg-red-400 transition-all cursor-pointer'>Add to cart</Button>
  
  
  </>
}
