"use client";

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import Typography from '../typography';

const RetailerSuccessSlider = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
    const swiperRef = useRef<any>(null);

    const stories = [
        {
            id: 1,
            name: "Tickford Superstore",
            description: "With a renovated store and strong community ties, Tickford continues to grow its business using our Retail Club and Day 1 fascia.",
            image: "/slide1.png",
            category: "Superstore Success",
            cta: "READ THE FULL STORY",
            ctaLink: "#"
        },
        {
            id: 2,
            name: "Pravin Food & Wine",
            description: "Pravin Supermarket has grown its store by staying proactive, joining our Retail Club, revamping its shopfront, and utilising in-store promotions to drive footfall in a highly competitive area.",
            image: "/slide1.png",
            category: "Market Leader",
            cta: "READ THE FULL STORY",
            ctaLink: "#"
        },
        {
            id: 3,
            name: "Corner Store Plus",
            description: "Small store, big dreams - expanded from corner shop to neighborhood favorite using our comprehensive retail support system.",
            image: "/slide1.png",
            category: "Growth Story",
            cta: "READ THE FULL STORY",
            ctaLink: "#"
        },
        {
            id: 4,
            name: "Family Grocers United",
            description: "Three generations of retail excellence, now powered by modern POS systems and inventory management for sustainable growth.",
            image: "/slide1.png",
            category: "Family Business",
            cta: "READ THE FULL STORY",
            ctaLink: "#"
        }
    ];

    // Check if mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        contentRefs.current = contentRefs.current.slice(0, stories.length);
    }, [stories.length]);

    const animateContent = (index: number, isActive: boolean) => {
        const contentEl = contentRefs.current[index];
        if (!contentEl) return;

        const elements = contentEl.querySelectorAll('.animate-element');

        if (isActive) {
            gsap.set(contentEl, {
                opacity: 1,
                width: 'auto',
                overflow: 'visible',
                display: 'block'
            });

            gsap.set(elements, {
                y: 40,
                opacity: 0
            });

            const tl = gsap.timeline({ delay: 0.3 });

            tl.to(elements, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power1.inOut"
            });
        } else {
            gsap.killTweensOf(elements);

            gsap.to(elements, {
                y: 0,
                opacity: 0,
                duration: 0.2,
                ease: "power1.Out",
                onComplete: () => {
                    gsap.set(contentEl, {
                        opacity: 0,
                        width: 0,
                        overflow: 'hidden',
                        display: 'none'
                    });
                }
            });
        }
    };

    // Desktop autoplay effect
    useEffect(() => {
        if (isMobile) return; // Skip if mobile

        const startAutoPlay = () => {
            intervalRef.current = setInterval(() => {
                setActiveIndex((prevIndex) => {
                    const newIndex = prevIndex === stories.length - 1 ? 0 : prevIndex + 1;
                    return newIndex;
                });
            }, 5000);
        };

        startAutoPlay();

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [stories.length, isMobile]);

    // Handle active index change for desktop
    useEffect(() => {
        if (isMobile) return; // Skip if mobile

        stories.forEach((_, index) => {
            animateContent(index, index === activeIndex);
        });
    }, [activeIndex, stories, isMobile]);

    // Handle manual card click for desktop
    const handleCardClick = (index: number) => {
        if (index === activeIndex) return;

        setActiveIndex(index);
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
        setTimeout(() => {
            intervalRef.current = setInterval(() => {
                setActiveIndex((prevIndex) =>
                    prevIndex === stories.length - 1 ? 0 : prevIndex + 1
                );
            }, 5000);
        }, 7000);
    };

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mb-8 md:px-0">
                <Typography variant='h2-s' className='mb-2'>SUCCESS STORIES</Typography>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <Typography variant='h2-m' className='md:w-[50%]'>See How Retailers Grow With DMART Retailer Club</Typography>

                    <button className="hidden md:block px-6 py-2 text-button-m border border-[var(--color-violet-40)] rounded-full  text-[var(--color-violet-40)]">
                        LEARN ABOUT THE CLUB
                    </button>
                </div>
            </div>

            {/* Mobile Swiper */}
            {isMobile ? (
                <div className="mobile-slider-container">
                    <Swiper
                        ref={swiperRef}
                        modules={[Autoplay, Pagination]}
                        spaceBetween={16}
                        slidesPerView={1.2}
                        centeredSlides={false}
                        speed={1800}
                        autoplay={{
                            delay: 1100,
                            disableOnInteraction: false,
                        }}

                        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                        className="pb-12"
                    >
                        {stories.map((story, index) => (
                            <SwiperSlide key={story.id}>
                                <div
                                    className={`relative rounded-2xl overflow-hidden bg-white transition-all duration-300 ${index === activeIndex ? '' : 'opacity-60'
                                        }`}
                                >
                                    <div className="relative h-[420px]">
                                        {/* Background Image */}
                                        <Image
                                            src={story.image}
                                            alt={story.name}
                                            className="absolute inset-0 w-full h-full object-cover"
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />

                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                                        {/* Content Overlay */}
                                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                            <div className="mb-2">
                                                <Typography variant='body-s'>{story.category}</Typography>
                                            </div>
                                            <Typography variant='body-xl' className='mb-3'>{story.name}</Typography>

                                            <Typography variant='body-m'>{story.description}</Typography>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            ) : (
                /* Desktop Cards Container */
                <div className="flex gap-4 h-96">
                    {stories.map((story, index) => (
                        <div
                            key={story.id}
                            className={`relative cursor-pointer transition-all duration-700 ease-in-out rounded-2xl overflow-hidden bg-white ${index === activeIndex
                                ? 'flex-[3] md:flex-[4]'
                                : 'flex-[1]'
                                }`}
                            onClick={() => handleCardClick(index)}
                        >
                            <div className='stories-main-wrapper flex gap-10 h-full items-center'>
                                {/* Image - Always visible */}
                                <div className={`story-image-wrapper flex-shrink-0 transition-all duration-700 ${index === activeIndex
                                    ? 'w-[250px] h-full'
                                    : 'w-[170px] h-full'
                                    }`}>
                                    <Image
                                        src={story.image}
                                        alt={story.name}
                                        className={`object-cover rounded-lg transition-all duration-700 ${index === activeIndex
                                            ? 'w-[250px] h-full'
                                            : 'w-[170px] h-full opacity-60 grayscale'
                                            }`}
                                        width={250}
                                        height={300}
                                    />
                                </div>

                                {/* Content - Only visible when active */}
                                <div
                                    ref={el => { contentRefs.current[index] = el; }}
                                    className="story-content flex-grow pr-6"
                                    style={{
                                        opacity: 0,
                                        width: 0,
                                        overflow: 'hidden',
                                        display: 'none'
                                    }}
                                >
                                    <div className='animate-element w-full h-full flex flex-col justify-center'>
                                        <Typography variant='body-xl' className='pb-3'>{story.name}</Typography>
                                        <Typography variant='body-m' className='pb-4 opacity-[0.7] md:w-[90%]'>{story.description}</Typography>

                                        <button className="inline-flex items-center text-button-s text-[var(--color-violet-40)]  border-b-[1px] w-fit pb-1 uppercase">
                                            {story.cta}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Mobile CTA */}
            <div className="md:hidden mt-8 text-center px-4">
                <button className="w-full px-6 py-3 border border-gray-300 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors duration-200">
                    LEARN ABOUT THE CLUB
                </button>
            </div>


        </div>
    );
};

export default RetailerSuccessSlider;