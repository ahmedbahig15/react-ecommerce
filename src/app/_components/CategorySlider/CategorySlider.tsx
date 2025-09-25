import { getAllCategories } from '@/api/category.api';
import { CategoryType } from '@/types/Product.type';
import SwiperCategory from '../Swiper/Swiper';



export default async function CategorySlider() {

   const allCategories:CategoryType[] = await getAllCategories()
  




  return <>
  
    <h2 className='text-3xl font-semibold my-5'>All Categories</h2>
  <SwiperCategory allCatetegories={allCategories}/>
  
  </>
}
