'use client'
import React from 'react'

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import Image from 'next/image';
import { FadeInGroup } from './ScrollReveal';

interface CarouselProps {
    data: string[];
    className?: string;
}

const InfiniteCarousel = ({ data, className }: CarouselProps) => {

    return (
        <FadeInGroup stagger={0.2}>
            <div className="relative">
                <Swiper
                    slidesPerView={5}
                    spaceBetween={30}
                    loop={true}
                    speed={4000}
                    freeMode={true}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                    }}
                    allowTouchMove={false}
                    simulateTouch={false}
                    modules={[FreeMode, Autoplay]}
                    className={`infiniteCarousel ${className}`}
                >
                    {
                        data.length > 0 && data.map((logo, index) => (
                            <SwiperSlide key={index}>
                                <Image
                                    src={logo}
                                    width={200}
                                    height={65}
                                    alt='Logo'
                                    className='w-full min-w-[200px] h-[55px] object-contain'
                                />
                            </SwiperSlide>
                        ))
                    }

                </Swiper >
            </div>
        </FadeInGroup>
    )
}

export default InfiniteCarousel