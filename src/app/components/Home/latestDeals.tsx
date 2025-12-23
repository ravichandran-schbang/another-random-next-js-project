"use client"

import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { WordReveal, SplitTextReveal, FadeInReveal, FadeInGroup } from '../ScrollReveal';
import Image from 'next/image';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Typography from '../typography';
import Link from 'next/link';
// import { url } from 'inspector';

interface SlideItem {
    id: number;
    title: string;
    sub_title_one: string;
    latest_deals: Array<{
        id: number;
        pdfImage: string;
        promotionName: string;
        pdfFile: string;
        pdfFileUrl: string | null;
        pdfImageUrl: string;
    }>
}

interface DealsProps {
    data: SlideItem;
}

const PromoSlider: React.FC<DealsProps> = ({ data }) => {
    const [showNavigation, setShowNavigation] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        // Check if desktop on mount and resize
        const checkDesktop = () => {
            setIsDesktop(window.innerWidth >= 1024);
        };

        checkDesktop();
        window.addEventListener('resize', checkDesktop);

        // Set navigation visibility based on slide count and desktop status
        setShowNavigation(data?.latest_deals?.length > 4 && isDesktop);

        return () => window.removeEventListener('resize', checkDesktop);
    }, [data?.latest_deals?.length, isDesktop]);

    return (
        <>
            <FadeInReveal>
                <div className="custom-container mx-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex flex-col gap-2">
                            <SplitTextReveal splitType="words" stagger={0.05}>
                                <Typography variant='h2-s' className='text-[var(--color-grey-60)]'>{data.title}</Typography>
                            </SplitTextReveal>
                            <WordReveal stagger={0.1} duration={0.6}>
                                <Typography variant='h2-m'>{data.sub_title_one}</Typography>
                            </WordReveal>
                        </div>

                        {/* Custom Navigation Buttons - Only show on desktop when slides > 4 */}
                        <FadeInReveal stagger={0.2}>
                            {showNavigation && (
                                <div className="hidden lg:flex gap-2">
                                    <button
                                        className="swiper-button-prev-custom w-10 h-10 flex items-center justify-center transition-colors cursor-pointer"
                                        aria-label="Previous slide"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="41" height="40" viewBox="0 0 41 40" fill="none">
                                            <g opacity="1">
                                                <path d="M34.25 20H6.75" stroke="#501573" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M18 8.75L6.75 20L18 31.25" stroke="#501573" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </g>
                                        </svg>
                                    </button>
                                    <button
                                        className="swiper-button-next-custom w-10 h-10 flex items-center justify-center transition-colors cursor-pointer"
                                        aria-label="Next slide"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="41" height="40" viewBox="0 0 41 40" fill="none">
                                            <path d="M6.75 20H34.25" stroke="#501573" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M23 8.75L34.25 20L23 31.25" stroke="#501573" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </FadeInReveal>
                    </div>
                </div>

                <div className='lg:px-[80px]'>
                    {/* Swiper Container */}
                    <div className='flex flex-col gap-5'>
                        <FadeInGroup stagger={0.2}>
                            <div className="relative">
                                <Swiper
                                    modules={[Navigation, Pagination]}
                                    spaceBetween={20}
                                    slidesPerView={1}
                                    navigation={showNavigation ? {
                                        prevEl: '.swiper-button-prev-custom',
                                        nextEl: '.swiper-button-next-custom',
                                    } : false}
                                    pagination={{
                                        el: '.swiper-pagination-custom',
                                        clickable: true,
                                        type: 'bullets',
                                        renderBullet: function (index, className) {
                                            return '<span data-index="' + index + '" class="' + className + '"></span>';
                                        },
                                    }}
                                    breakpoints={{
                                        300: {
                                            slidesPerView: 1.25,
                                            spaceBetween: 20,
                                            slidesOffsetBefore: 20,
                                            slidesOffsetAfter: 20
                                        },
                                        768: {
                                            slidesPerView: 3.2,
                                            spaceBetween: 24,
                                            slidesOffsetBefore: 20,
                                            slidesOffsetAfter: 20
                                        },
                                        1024: {
                                            slidesPerView: 4,
                                            spaceBetween: 24,
                                        },
                                    }}
                                    className="w-full"
                                >
                                    {data?.latest_deals?.map((slide) => (
                                        <SwiperSlide key={slide.id} data-scroll>
                                            <div className="group cursor-pointer">
                                                <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-[3.5/5]">
                                                    {slide.pdfFileUrl ? (
                                                        <Link href={slide.pdfFileUrl} target='_blank'>
                                                            <Image
                                                                width={300}
                                                                height={400}
                                                                src={slide.pdfImageUrl}
                                                                alt={`Slide ${slide.id}`}
                                                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                            />
                                                        </Link>
                                                    ) : (
                                                        <Image
                                                            width={300}
                                                            height={400}
                                                            src='/images/DefaultImage.png'
                                                            alt={`Slide ${slide.id}`}
                                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>
                        </FadeInGroup>
                        {/* External Pagination - Only visible on mobile */}
                        <div className="lg:hidden flex justify-center">
                            <div className="swiper-pagination-custom"></div>
                        </div>
                    </div>
                </div>
            </FadeInReveal>
        </>

    );
};

export default PromoSlider;