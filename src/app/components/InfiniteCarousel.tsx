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
            <div className="relative" data-scroll>
                {
                    data?.length > 0 &&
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
                        breakpoints={{
                            300: {
                                slidesPerView: 2.5,
                                spaceBetween: 30,
                            },
                            768: {
                                slidesPerView: 3.2,
                                spaceBetween: 35,
                            },
                            1024: {
                                slidesPerView: 5,
                                spaceBetween: 60,
                            },
                        }}
                        allowTouchMove={false}
                        simulateTouch={false}
                        modules={[FreeMode, Autoplay]}
                        className={`infiniteCarousel ${className}`}
                    >
                        {
                            data.map((logo, index) => (
                                <SwiperSlide key={index}>
                                    <Image
                                        src={logo || '/images/DefaultImage.png'}
                                        width={200}
                                        height={65}
                                        alt='Logo'
                                        className='w-full  md:min-w-[200px] h-[35px] md:h-[55px] object-contain'
                                    />
                                </SwiperSlide>
                            ))
                        }

                    </Swiper >
                }
            </div>
        </FadeInGroup>
    )
}

export default InfiniteCarousel