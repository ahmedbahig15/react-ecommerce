'use client'
import Image from 'next/image'
import logo from '../../../../public/images/freshcart-logo.svg'
import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Moon, ShoppingCart, Sun } from 'lucide-react'
import { useContext } from 'react'
import { CartContext } from '@/Context/Cart.Context'
import { useTheme } from 'next-themes'





export default function Navbar() {

  const { theme, setTheme } = useTheme()

  const router = useRouter()
  const {data} = useSession()
  const context = useContext(CartContext)
  

  async function handleLogout(){
    await signOut()
    router.push('/Login')
  }
   

  return <>
    
    <nav className='bg-slate-300 py-6 dark:bg-black dark:text-white'>
        <div className="container flex justify-between items-center">

         <div className="left">
              <ul className='flex items-center gap-3'>
                <li> <Link href={'/'}> <Image src={logo} alt='logo'/> </Link> </li>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/Products">Products</Link></li>
                <li><Link href="/Categories">Categories</Link></li>
                <li><Link href="/Brands">Brands</Link></li>
                { data ?
                <>
                <li><Link href="/allorders">Orders</Link></li>
                </>  
                : ''
              }
            </ul>
         </div>
         <div className="right">
            <ul className='flex gap-3 items-center'>
              <li className='block dark:hidden'> <Moon onClick={()=>{ setTheme('dark') }}/> </li>
              <li className='hidden dark:block'> <Sun onClick={()=>{ setTheme('light') }}/> </li>
              {data ? 
                 <li className='relative'> 
                  <Link href="/cart"><ShoppingCart/></Link> 
                 {<h5 className='bg-green-500 text-white rounded-full w-5 h-5 flex justify-center items-center absolute top-[-15px] end-[-15px]'>{context?.numOfCartItems || 0}</h5>}
                  </li>
              : ''
              }
                <li> <i className='fa-brands fa-facebook'></i> </li>
                <li> <i className='fa-brands fa-instagram'></i> </li>
                <li> <i className='fa-brands fa-twitter'></i> </li>
                <li> <i className='fa-brands fa-linkedin'></i> </li>
                <li> <i className='fa-brands fa-tiktok'></i> </li>
                { data ?
                <>
                    <li onClick={handleLogout}><Link href="">logout</Link></li>
                     <li>hi, {data.user?.name}</li>
                </> 
                :
                <>
                  <li><Link href="/Login">login</Link></li>
                  <li><Link href="/Register">register</Link></li>
                </>
                
              }
            </ul>
         </div>

        </div>
    </nav>

  </>
}
