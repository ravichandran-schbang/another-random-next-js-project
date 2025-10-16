'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import 'swiper/css/effect-fade';
import "swiper/css/navigation";
import "swiper/css/pagination";

import { EffectFade, Autoplay, Pagination } from 'swiper/modules';
import { FadeInReveal } from '../../ScrollReveal';


interface images {
    id: number;
    featured_brands: Array<{
        id: number;
        link: string | null;
        image: {
            url: string;
        }
    }>
}
interface SwiperSliderProps {
    data: images;
    autoplay?: boolean;
    autoplayDelay?: number;
    showPagination?: boolean;
    className?: string;
    effect?: string;
}

const SingleImageSlider: React.FC<SwiperSliderProps> = ({
    data,
    autoplay = true,
    autoplayDelay = 3000,
    className = '',
    effect = 'fade'
}) => {

    if (!data || data?.featured_brands?.length === 0) {
        return (
            <div className={`flex items-center justify-center h-64 md:h-80 lg:h-96 bg-gray-100 rounded-lg ${className}`}>
                <p className="text-gray-500">No images to display</p>
            </div>
        );
    }

    return (
        <>
            <FadeInReveal>
                <div className={`relative w-full flex flex-col gap-5 items-center justify-center ${className}`}>
                    {data?.featured_brands?.length > 0 && (
                        <>
                            <div className='w-full overflow-hidden rounded-lg shadow-lg'>
                                <Swiper
                                    className="w-full h-64 md:h-80 lg:h-96"
                                    spaceBetween={30}
                                    allowTouchMove={true}
                                    effect={effect}
                                    centeredSlides={false}
                                    loop={true}
                                    pagination={{
                                        el: '.promo-slider-pagination',
                                        clickable: true,
                                        type: 'bullets',
                                        renderBullet: function (index, className) {
                                            return '<span data-index="' + index + '" class="' + className + '"></span>';
                                        },
                                    }}
                                    breakpoints={{
                                        640: {
                                            slidesPerView: 1,
                                            spaceBetween: 20,
                                        },
                                        768: {
                                            slidesPerView: 1,
                                            spaceBetween: 25,
                                        },
                                        1024: {
                                            slidesPerView: 1,
                                            spaceBetween: 40,
                                        },
                                    }}
                                    autoplay={autoplay ? {
                                        delay: autoplayDelay,
                                        disableOnInteraction: false,
                                    } : false}
                                    modules={[EffectFade, Autoplay, Pagination]}
                                >
                                    {data?.featured_brands?.map((image, index) => (
                                        <SwiperSlide key={index}>
                                            <div className={`relative w-full h-64 md:h-80 lg:h-96`}>
                                                <Image
                                                    src={image?.image?.url}
                                                    alt={`Slide ${index + 1}`}
                                                    fill
                                                    className="object-cover"
                                                    priority={index === 0}
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw" />
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                            <div className="flex justify-center">
                                <div className="promo-slider-pagination"></div>
                            </div>
                        </>
                    )}


                    {/* Custom CSS for pagination styling - specific to this component */}
                    <style jsx global>{`
                        /* Mobile-only pagination styles for PromoSlider */
                        @media (max-width: 1023px) {
                            .promo-slider-pagination {
                                position: relative !important;
                                bottom: auto !important;
                                left: auto !important;
                                transform: none !important;
                                display: flex;
                                gap: 8px;
                                justify-content: center;
                                align-items: center;
                            }

                            .promo-slider-pagination .swiper-pagination-bullet {
                                width: 35px;
                                height: 3.5px;
                                background: #D0D0D0;
                                opacity: 1;
                                margin: 0 !important;
                                border-radius: 8px;
                                transition: all 0.3s ease;
                                cursor: pointer;
                            }

                            .promo-slider-pagination .swiper-pagination-bullet-active {
                                background: #501573;
                                width: 70px;
                                border-radius: 4px;
                            }
                        }

                        /* Desktop pagination styles for PromoSlider */
                        @media (min-width: 1024px) {
                            .promo-slider-pagination {
                                position: relative !important;
                                bottom: auto !important;
                                left: auto !important;
                                transform: none !important;
                                display: flex;
                                gap: 8px;
                                justify-content: center;
                                align-items: center;
                            }

                            .promo-slider-pagination .swiper-pagination-bullet {
                                width: 50px;
                                height: 5px;
                                background: var(--color-violet-5);
                                opacity: 1;
                                margin: 0 !important;
                                border-radius: 8px;
                                transition: all 0.3s ease;
                                cursor: pointer;
                            }

                            .promo-slider-pagination .swiper-pagination-bullet-active {
                                background:var(--color-violet-80);
                                width: 100px;
                                border-radius: 4px;
                            }
                        }
                    `}</style>
                </div>
            </FadeInReveal>
        </>

    );
};

export default SingleImageSlider;