'use client'
import Image from 'next/image'
import image1 from '../../../../public/images/slider-image-1.jpeg'
import image2 from '../../../../public/images/slider-image-2.jpeg'
import image3 from '../../../../public/images/slider-image-3.jpeg'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/autoplay';

export default function HomeSlider() {
  return <>
  
 <div className='grid grid-cols-12 ps-9'>

   <div className="col-span-8 align-middle">
    <Swiper slidesPerView={1} autoplay={true} loop>
     <SwiperSlide>  <Image src={image1} alt='image1' className='h-100 flex mx-auto align-middle'/> </SwiperSlide>
     <SwiperSlide>  <Image src={image2} alt='image2' className='h-100 flex mx-auto align-middle'/> </SwiperSlide>
     <SwiperSlide>  <Image src={image3} alt='image3' className='h-100 flex mx-auto align-middle'/> </SwiperSlide>
    </Swiper>

   </div>
   <div className="col-span-4 ps-6">
    <Image src={image2} alt='image2' className='w-80 h-50 align-middle'/>
    <Image src={image3} alt='image3' className='w-80 h-50 align-middle'/>
   </div>

 </div>
  </>
}
