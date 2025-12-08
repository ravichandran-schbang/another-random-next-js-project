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
    section_medias_mobile: Array<{
        id: number;
        url: string | null;
    }>
    section_medias_desktop: Array<{
        id: number;
        url: string | null;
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

    if (!data || (data?.section_medias_desktop?.length === 0 && data?.section_medias_mobile?.length === 0)) {
        return (
            <div className={`flex items-center justify-center h-64 md:h-80 lg:h-96 bg-gray-100 rounded-lg ${className}`}>
                <p className="text-gray-500">No images to display</p>
            </div>
        );
    }

    const renderSwiper = (images: Array<{ id: number; url: string | null }>, paginationClass: string) => (
        <>
            <div className='w-full mb-[15px] md:mb-[20px] lg:mb-[30px] h-[150px] md:h-[300px] lg:h-[450px] xl:h-[500px]  overflow-hidden rounded-[8px] md:rounded-3xl '>
                <Swiper
                    className="w-full h-full bg-transparent"
                    spaceBetween={30}
                    allowTouchMove={true}
                    effect={effect}
                    centeredSlides={false}
                    loop={true}
                    pagination={{
                        el: `.${paginationClass}`,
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
                    {images?.map((image, index) => (
                        <SwiperSlide key={index} className='h-full'>
                            <Image
                                src={image?.url || 'DefaultImage.png'}
                                alt={`Slide ${index + 1}`}
                                fill
                                className=" h-full w-full"
                                priority={index === 0}
                                sizes="" />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
            <div className="flex justify-center">
                <div className={paginationClass}></div>
            </div>
        </>
    );

    return (
        <>
            <FadeInReveal>
                <div className={`relative w-full flex flex-col gap-5 items-center justify-center ${className}`}>
                    {/* Mobile Images - Show on screens smaller than 1024px */}
                    {data?.section_medias_mobile?.length > 0 && (
                        <div className="block lg:hidden w-full">
                            {renderSwiper(data.section_medias_mobile, 'promo-slider-pagination-mobile')}
                        </div>
                    )}

                    {/* Desktop Images - Show on screens 1024px and larger */}
                    {data?.section_medias_desktop?.length > 0 && (
                        <div className="hidden lg:block w-full">
                            {renderSwiper(data.section_medias_desktop, 'promo-slider-pagination-desktop')}
                        </div>
                    )}

                    {/* Custom CSS for pagination styling - specific to this component */}
                    <style jsx global>{`
                        /* Mobile-only pagination styles for PromoSlider */
                        @media (max-width: 1023px) {
                            .promo-slider-pagination-mobile {
                                position: relative !important;
                                bottom: auto !important;
                                left: auto !important;
                                transform: none !important;
                                display: flex;
                                gap: 8px;
                                justify-content: center;
                                align-items: center;
                            }

                            .promo-slider-pagination-mobile .swiper-pagination-bullet {
                                width: 35px;
                                height: 3.5px;
                                background: var(--color-violet-5);
                                opacity: 1;
                                margin: 0 !important;
                                border-radius: 8px;
                                transition: all 0.3s ease;
                                cursor: pointer;
                            }

                            .promo-slider-pagination-mobile .swiper-pagination-bullet-active {
                                background: var(--color-violet-40);
                                width: 70px;
                                border-radius: 4px;
                            }
                        }

                        /* Desktop pagination styles for PromoSlider */
                        @media (min-width: 1024px) {
                            .promo-slider-pagination-desktop {
                                position: relative !important;
                                bottom: auto !important;
                                left: auto !important;
                                transform: none !important;
                                display: flex;
                                gap: 8px;
                                justify-content: center;
                                align-items: center;
                            }

                            .promo-slider-pagination-desktop .swiper-pagination-bullet {
                                width: 50px;
                                height: 5px;
                                background: var(--color-violet-5);
                                opacity: 1;
                                margin: 0 !important;
                                border-radius: 8px;
                                transition: all 0.3s ease;
                                cursor: pointer;
                            }

                            .promo-slider-pagination-desktop .swiper-pagination-bullet-active {
                                background:var(--color-violet-40);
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