"use client"

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { WordReveal, SplitTextReveal, FadeInReveal, FadeInGroup } from '../ScrollReveal';
// Import Swiper type
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Typography from '../typography';

interface TradeData {
    id: number;
    image: string;
    date: string;
    description: string;
    title: string;
}

const TradeCorners: React.FC = () => {
    const [showNavigation, setShowNavigation] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);
    const [showMobileNavigation, setShowMobileNavigation] = useState(false);
    const swiperRef = useRef<SwiperType | null>(null);

    const trades: TradeData[] = [
        {
            id: 1,
            title: "Supplier Week | Diageo",
            date: "14th - 20th July 2025 | UK",
            description: "This week we teamed up with Diageo to offer you amazing deals to maximize your profits.You are bound to make INSTANT SALES if you stock up now on Smirnoff, Gordons, Captain Morgan and many more! Hurry up, these offers are only available from Monday 14th Jul - Sunday 20th Jul 2025.",
            image: "/slide1.png",
        },
        {
            id: 2,
            title: "Supplier Week | Diageo",
            date: "14th - 20th July 2025 | UK",
            description: "This week we teamed up with Diageo to offer you amazing deals to maximize your profits.You are bound to make INSTANT SALES if you stock up now on Smirnoff, Gordons, Captain Morgan and many more! Hurry up, these offers are only available from Monday 14th Jul - Sunday 20th Jul 2025.",
            image: "/slide2.png",
        },
        {
            id: 3,
            title: "Supplier Week | Diageo",
            date: "14th - 20th July 2025 | UK",
            description: "This week we teamed up with Diageo to offer you amazing deals to maximize your profits.You are bound to make INSTANT SALES if you stock up now on Smirnoff, Gordons, Captain Morgan and many more! <br> <br>Hurry up, these offers are only available from Monday 14th Jul - Sunday 20th Jul 2025.",
            image: "/slide3.png",
        },
        {
            id: 4,
            title: "Supplier Week | Diageo",
            date: "14th - 20th July 2025 | UK",
            description: "This week we teamed up with Diageo to offer you amazing deals to maximize your profits.You are bound to make INSTANT SALES if you stock up now on Smirnoff, Gordons, Captain Morgan and many more! Hurry up, these offers are only available from Monday 14th Jul - Sunday 20th Jul 2025.",
            image: "/slide4.png",
        }
    ];

    useEffect(() => {
        // Check if desktop on mount and resize
        const checkDesktop = () => {
            setIsDesktop(window.innerWidth >= 1024);
        };

        checkDesktop();
        window.addEventListener('resize', checkDesktop);

        // Set navigation visibility based on slide count and desktop status
        setShowNavigation(trades.length > 1 && isDesktop);
        setShowMobileNavigation(trades.length > 1 && !isDesktop);

        return () => window.removeEventListener('resize', checkDesktop);
    }, [trades.length, isDesktop]);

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
        <div className="w-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex flex-col gap-2">
                    <SplitTextReveal splitType="words" stagger={0.05}>
                        <Typography variant='h2-s' className='text-[var(--color-grey-60)]'>Trade Corners</Typography>
                    </SplitTextReveal>
                    <WordReveal stagger={0.1} duration={0.6}>
                        <Typography variant='h2-m'>Our Latest Trade Events</Typography>
                    </WordReveal>
                </div>

                {/* Custom Navigation Buttons - Only show on desktop when slides > 1 */}
                <FadeInReveal >
                    {showNavigation && (
                        <div className="hidden lg:flex gap-2">
                            <button
                                onClick={handlePrevClick}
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
                                onClick={handleNextClick}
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
            <div className='flex flex-col gap-5'>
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
                                640: {
                                    slidesPerView: 1.1,
                                    spaceBetween: 20,
                                },
                                768: {
                                    slidesPerView: 1.15,
                                    spaceBetween: 35,
                                },
                                1024: {
                                    slidesPerView: 1.1,
                                    spaceBetween: 60,
                                },
                            }}
                            className="w-full trade-corners-swiper"
                        >
                            {trades.map((trade) => (
                                <SwiperSlide key={trade.id} data-scroll>
                                    <div className="group cursor-pointer">
                                        <div className="relative overflow-hidden flex flex-col md:flex-row items-center gap-5 md:gap-20">
                                            <div className="image-wrapper rounded-lg h-full w-full md:w-[60%] relative">
                                                <FadeInReveal>
                                                    <Image
                                                        src={trade.image}
                                                        alt={`Slide ${trade.id}`}
                                                        className="w-full h-[300px] transition-transform duration-300"
                                                        height={305}
                                                        width={400}
                                                    />
                                                </FadeInReveal>
                                            </div>
                                            <div className='trade-info-wrapper w-[95%]'>
                                                <FadeInReveal>
                                                    <Typography variant='h3' className='mb-2 text-[var(--color-violet-40)]'>{trade.title}</Typography>
                                                    <Typography variant='body-l' className='mb-5'>{trade.date}</Typography>
                                                    <Typography variant='body-m' className='text-[var(--color-grey-60)]' dangerouslySetInnerHTML={{ __html: trade.description }}></Typography>
                                                </FadeInReveal>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </FadeInGroup>
            </div>
        </div>
    );
}

export default TradeCorners;