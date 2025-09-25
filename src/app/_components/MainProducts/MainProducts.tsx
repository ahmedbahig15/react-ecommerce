import getAllProducts from '@/api/product.api'
import { ProductType } from '@/types/Product.type'
import React from 'react'
import Product from '../Product/Product'

export default async function MainProducts() {

    const allProducts:ProductType[] = await getAllProducts()
  return <>
  
   <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 py-10">
      {allProducts.map((product)=>  <Product key={product._id} product={product}/>)}
   </div>
  
  </>
}
