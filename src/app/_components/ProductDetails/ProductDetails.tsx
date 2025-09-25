
import { ProductType } from '@/types/Product.type'
import { Star } from 'lucide-react'
import React from 'react'
import MyButton from '../MyButton/MyButton'
import Image from 'next/image'

export default function ProductDetails({productDetails}:{productDetails:ProductType}) {
  return <>
  
    <div className='col-span-4'>
        {/* <img src={productDetails.imageCover} className='w-full' alt="" /> */}
        <Image src={productDetails.imageCover} alt={productDetails.title} width={500} height={500}/>
        </div> 
       <div className='col-span-8 space-y-4'>
        <h2 className='text-2xl font-semibold'>{productDetails.title}</h2>
        <h3 className='text-lg text-blue-500'>{productDetails.category.name}</h3>
        <p>{productDetails.description}</p>

        <div className="flex justify-between items-center w-full">
      <h5>{productDetails.price} EGP</h5>
      <h5 className="flex">{productDetails.ratingsAverage} <Star className="fill-yellow-400 text-yellow-500"/> </h5>
    </div>
    
    <MyButton id={productDetails._id}/>
    </div> 
  
  </>
}
