'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { CategoryType } from '@/types/Product.type';
import Image from 'next/image';

export default function SwiperCategory({allCatetegories}:{allCatetegories:CategoryType[]}) {
  return <>
  
    <Swiper slidesPerView={7} spaceBetween={10} autoplay={true} loop>
     {allCatetegories.map((category)=> <SwiperSlide key={category.name}> 
      {/* <img src={category.image} alt={category.name} className='w-full object-cover h-[200px]' /> */}
      <Image src={category.image} alt={category.name} width={500} height={500} className='h-[200px] object-cover'/>
      <h3 className='font-semibold'>{category.name}</h3>
      </SwiperSlide>)}
    </Swiper>
  
  
  
  </>
}

