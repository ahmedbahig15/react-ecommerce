'use client'
import React, { createContext, useEffect, useState , ReactNode , Dispatch, SetStateAction } from 'react'
import { getProductFromCart } from '@/api/cart.api'
import { ProductType } from '@/types/Product.type'
import { CartType } from '@/types/Cart.type'



type CartProduct = {
    count:number,
    _id:string,
    price:number,
    product:ProductType
}


type CartResponse = {
    status:string,
    numOfCartItems:number,
    cartId:string,
    data:{
      products:CartProduct[]
    }
}


type CartContextType = {
    numOfCartItems: number | null
    setNumOfCartItems: Dispatch<SetStateAction<number | null>>
    handleCart: () => Promise<CartType>
    allProducts: CartProduct[]
    setAllProducts: Dispatch<SetStateAction<CartProduct[]>>
    totalPrice: number
}





export const CartContext = createContext<CartContextType | null>(null)



export default function CartProvider({ children }: { children: ReactNode }) {
  const [numOfCartItems, setNumOfCartItems] = useState<number | null>(null)
  const [allProducts, setAllProducts] = useState<CartProduct[]>([])
  const [totalPrice, setTotalPrice] = useState<number>(0)

   async function handleCart() {
    try {
      const data = await getProductFromCart()

    setAllProducts(data?.data?.products)

    let sum = 0
    data?.data?.products.forEach((product: CartProduct) => {
      sum += product.count
    })

    setNumOfCartItems(sum);
    setTotalPrice(data?.data?.totalCartPrice);

    console.log(data);

    return data;
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    handleCart()
  }, [])

  return (
    <CartContext.Provider value={{numOfCartItems, setNumOfCartItems, handleCart, setAllProducts, allProducts, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}
