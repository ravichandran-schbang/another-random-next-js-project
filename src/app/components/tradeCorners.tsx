"use client"

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { WordReveal, SplitTextReveal, FadeInReveal, FadeInGroup } from './ScrollReveal';
// Import Swiper type
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Typography from './typography';

interface TradeData {
    id: number;
    title: string;
    sub_title_one: string;
    latest_trade_events: Array<{
        id: number;
        title: string;
        date: string;
        location: string;
        description: string;
        event_media_desktop: {
            url: string;
        }
        event_media_mobile: {
            url: string;
        }
    }>
}

interface TradeProps {
    data: TradeData;
}

const TradeCorners: React.FC<TradeProps> = ({ data }) => {
    const [showNavigation, setShowNavigation] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);
    const [showMobileNavigation, setShowMobileNavigation] = useState(false);
    const swiperRef = useRef<SwiperType | null>(null);

    // Early return if data is not properly structured
    // if (!data || !data.latest_trade_events) {
    //     return (
    //         <div className="w-full">
    //             <div className="flex flex-col gap-2 mb-6">
    //                 <Typography variant='h2-s' className='text-[var(--color-grey-60)]'>Trade Corners</Typography>
    //                 <Typography variant='h2-m'>Our Latest Trade Events</Typography>
    //             </div>
    //             <div className="text-center py-8">
    //                 <Typography variant='body-m' className='text-[var(--color-grey-60)]'>
    //                     No trade events available at this time.
    //                 </Typography>
    //             </div>
    //         </div>
    //     );
    // }

    useEffect(() => {
        // Check if desktop on mount and resize
        const checkDesktop = () => {
            setIsDesktop(window.innerWidth >= 1024);
        };

        checkDesktop();
        window.addEventListener('resize', checkDesktop);

        // Set navigation visibility based on slide count and desktop status
        setShowNavigation(data.latest_trade_events?.length > 1 && isDesktop);
        setShowMobileNavigation(data.latest_trade_events?.length > 1 && !isDesktop);

        return () => window.removeEventListener('resize', checkDesktop);
    }, [data.latest_trade_events?.length, isDesktop]);

    // Navigation handlers
    const handlePrevClick = () => {
        if (swiperRef.current) {
            swiperRef.current.slidePrev();
        }
    };

    const handleNextClick = () => {
        if (swiperRef.current) {
            swiperRef.current.slideNext();
        }
    };

    return (
        <>
            <FadeInReveal>
                <div className="w-full">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6 custom-container mx-auto">
                        <div className="flex flex-col gap-2">
                            <SplitTextReveal splitType="words" stagger={0.05}>
                                <Typography variant='h2-s' className='text-[var(--color-grey-60)]'>{data.title}</Typography>
                            </SplitTextReveal>
                            <WordReveal stagger={0.1} duration={0.6}>
                                <Typography variant='h2-m'>{data.sub_title_one}</Typography>
                            </WordReveal>
                        </div>

                        {/* Custom Navigation Buttons - Only show on desktop when slides > 1 */}
                        <FadeInReveal >
                            {showNavigation && (
                                <div className="hidden lg:flex gap-2">
                                    <button
                                        className="tradeSwiper-button-prev-custom w-10 h-10 flex items-center justify-center transition-colors cursor-pointer hover:opacity-70"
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
                                        className="tradeSwiper-button-next-custom w-10 h-10 flex items-center justify-center transition-colors cursor-pointer hover:opacity-70"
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

                    {/* Swiper Container */}
                    <div className='flex flex-col gap-5 px-[20px] md:px-0 relative '>
                        <FadeInGroup stagger={0.2}>
                            <div className="relative">
                                {/* Mobile Navigation Overlay - Positioned over the swiper */}
                                {showMobileNavigation && (
                                    <div className="lg:hidden absolute inset-0 h-fit top-[20%] pointer-events-none z-10 flex items-center justify-between ">
                                        <button
                                            onClick={handlePrevClick}
                                            className="tradeSwiper-button-prev-mobile w-10 h-10 flex items-center justify-center transition-all cursor-pointer pointer-events-auto active:scale-95"
                                            aria-label="Previous slide"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="41" viewBox="0 0 40 41" fill="none">
                                                <g opacity="1">
                                                    <path d="M33.75 20.48H6.25" stroke="#F3EDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path d="M17.5 9.22998L6.25 20.48L17.5 31.73" stroke="#F3EDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </g>
                                            </svg>
                                        </button>
                                        <button
                                            onClick={handleNextClick}
                                            className="tradeSwiper-button-next-mobile w-10 h-10 flex items-center justify-center transition-all cursor-pointer pointer-events-auto active:scale-95"
                                            aria-label="Next slide"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="41" viewBox="0 0 40 41" fill="none">
                                                <path d="M6.25 20.48H33.75" stroke="#F3EDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M22.5 9.22998L33.75 20.48L22.5 31.73" stroke="#F3EDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                )}

                                <Swiper
                                    modules={[Navigation, Pagination]}
                                    spaceBetween={50}
                                    slidesPerView={1}
                                    loop={false}
                                    navigation={showNavigation ? {
                                        prevEl: '.tradeSwiper-button-prev-custom',
                                        nextEl: '.tradeSwiper-button-next-custom',
                                    } : false}
                                    onSwiper={(swiper) => {
                                        swiperRef.current = swiper;
                                    }}
                                    breakpoints={{
                                        300: {
                                            slidesPerView: 1,
                                            spaceBetween: 20,
                                        },
                                        767: {
                                            slidesPerView: 1.2,
                                            spaceBetween: 35,
                                            slidesOffsetBefore: 30,
                                            slidesOffsetAfter: 60,
                                        },
                                        1024: {
                                            slidesPerView: 1.15,
                                            spaceBetween: 40,
                                            slidesOffsetBefore: 80,
                                            slidesOffsetAfter: 60,
                                        },
                                    }}
                                    className="w-full trade-corners-swiper "
                                >
                                    {(data.latest_trade_events || []).map((trade) => (
                                        trade.title && trade.event_media_desktop?.url ? (
                                            <SwiperSlide key={trade.id} data-scroll className='transition-opacity duration-300'>
                                                <div className="group cursor-pointer">
                                                    <FadeInReveal>
                                                        <div className="relative overflow-hidden flex flex-col lg:flex-row items-start gap-5 md:gap-15 h-full">
                                                            <div className="image-wrapper rounded-lg h-full w-full lg:w-[60%] relative">

                                                                <Image
                                                                    src={trade.event_media_desktop.url}
                                                                    alt={`Slide ${trade.id}`}
                                                                    className="w-full h-[310px] lg:h-[320px] object-cover rounded-2xl transition-transform duration-300"
                                                                    height={305}
                                                                    width={400}
                                                                />

                                                            </div>
                                                            <div className='trade-info-wrapper xl:w-[75%] pr-2.5 flex flex-col justify-between h-full gap-3.5'>

                                                                <Typography variant='h3' className='mb-2 text-[var(--color-violet-40)]'>{trade.title}</Typography>
                                                                <Typography variant='body-l' className='mb-5'>{trade.date}</Typography>
                                                                <Typography variant='body-m' className='text-[var(--color-grey-60)] xl:w-[85%]' dangerouslySetInnerHTML={{ __html: trade.description }}></Typography>

                                                            </div>
                                                        </div>
                                                    </FadeInReveal>
                                                </div>
                                            </SwiperSlide>
                                        ) : null
                                    ))}
                                </Swiper>
                            </div>
                        </FadeInGroup>
                    </div>
                </div>
            </FadeInReveal>

        </>

    );
}

export default TradeCorners;