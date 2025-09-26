"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
// Import Swiper type
import type { Swiper as SwiperType } from 'swiper';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import Typography from './typography';
import { FadeInReveal, SplitTextReveal, WordReveal } from './ScrollReveal';
import ButtonLine from "./ui/ButtonLineAnimation";
import Button from "./ui/buttonAnimation";
import clsx from "clsx";
import Link from "next/link";


interface SuccessStoriesData {
    id?: number;
    title?: string | null;
    sub_title_one?: string | null;
    sub_title_two?: string | null;
    section_cta?: {
        id: number;
        title: string;
        link: string;
    };
    success_stories?: Array<{
        id?: number;
        documentId?: string;
        title?: string;
        slug?: string;
        cta_title?: string;
        description?: string;
        media_desktop?: {
            id: number;
            documentId: string;
            url: string;
            alternativeText: string | null;
            mime: string;
            ext: string;
            isUrlSigned?: boolean;
        };
        media_mobile?: {
            id: number;
            documentId: string;
            url: string;
            alternativeText: string | null;
            mime: string;
            ext: string;
            isUrlSigned?: boolean;
        };
    }>;
    darkBG?: boolean;
}

interface StoriesProps {
    data: SuccessStoriesData;
}

const RetailerSuccessSlider: `React.FC<StoriesProps> `= ({ data }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
    const swiperRef = useRef<SwiperType | null>(null);
    const isAnimatingRef = useRef(false);
    const componentMountedRef = useRef(false);

    // Memoize stories to prevent dependency changes
    const stories = useMemo(() => data?.success_stories || [], [data?.success_stories]);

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
        componentMountedRef.current = true;

        return () => {
            componentMountedRef.current = false;
        };
    }, [stories.length]);

    const animateContent = useCallback((index: number, isActive: boolean) => {
        const contentEl = contentRefs.current[index];
        if (!contentEl) return;

        const elements = contentEl.querySelectorAll('.animate-element');

        if (isActive) {
            isAnimatingRef.current = true;

            gsap.set(contentEl, {
                opacity: 1,
                width: 'auto',
                overflow: 'visible',
                display: 'block'
            });

            gsap.set(elements, {
                x: 100,
                opacity: 0
            });

            const tl = gsap.timeline({
                delay: 0.3,
                onComplete: () => {
                    isAnimatingRef.current = false;
                }
            });

            tl.to(elements, {
                x: 0,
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
    }, []);

    // Clear interval helper
    const clearAutoplay = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    // Start autoplay helper
    const startAutoplay = useCallback(() => {
        clearAutoplay();

        intervalRef.current = setInterval(() => {
            if (!isAnimatingRef.current && componentMountedRef.current) {
                setActiveIndex((prevIndex) => {
                    const newIndex = (prevIndex + 1) % stories.length;
                    return newIndex;
                });
            }
        }, 5000);
    }, [stories.length, clearAutoplay]);

    // Desktop autoplay effect with proper cleanup
    useEffect(() => {
        if (isMobile) {
            clearAutoplay();
            return;
        }

        // Small delay to ensure component is fully mounted
        const timeoutId = setTimeout(() => {
            startAutoplay();
        }, 100);

        return () => {
            clearTimeout(timeoutId);
            clearAutoplay();
        };
    }, [isMobile, startAutoplay, clearAutoplay]);

    // Handle active index change for desktop with proper animation queue
    useEffect(() => {
        if (isMobile) return;

        // Ensure previous animations are completed before starting new ones
        stories.forEach((_, index) => {
            animateContent(index, index === activeIndex);
        });
    }, [activeIndex, stories, isMobile, animateContent]);

    // Handle manual card click for desktop
    const handleCardClick = useCallback((index: number) => {
        if (index === activeIndex || isAnimatingRef.current) return;

        // Clear existing autoplay
        clearAutoplay();

        // Set new active index
        setActiveIndex(index);

        // Restart autoplay after a longer delay
        setTimeout(() => {
            if (componentMountedRef.current && !isMobile) {
                startAutoplay();
            }
        }, 7000);
    }, [activeIndex, isMobile, clearAutoplay, startAutoplay]);

    // Intersection Observer for viewport detection
    useEffect(() => {
        if (isMobile) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !isMobile) {
                        // Component is in viewport, restart autoplay
                        startAutoplay();
                    } else {
                        // Component is out of viewport, stop autoplay
                        clearAutoplay();
                    }
                });
            },
            { threshold: 0.1 }
        );

        const sliderElement = document.querySelector('.desktop-slider-container');
        if (sliderElement) {
            observer.observe(sliderElement);
        }

        return () => {
            if (sliderElement) {
                observer.unobserve(sliderElement);
            }
            clearAutoplay();
        };
    }, [isMobile, startAutoplay, clearAutoplay]);

    // Return null or loading state if no stories
    if (!stories.length) {
        return null;
    }

    return (
        <div className="w-full">
            {/* Header */}
            <div className="mb-8 md:px-0">
                <SplitTextReveal splitType="words" stagger={0.05}>
                    <Typography variant='h2-s' className={clsx(`mb-2 `, data.darkBG ? 'text-[var(--color-grey-5)]' : '')}>{data?.title || 'SUCCESS STORIES'}</Typography>
                </SplitTextReveal>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <WordReveal stagger={0.1} duration={0.6}>
                        <Typography variant='h2-m' className={clsx(`md:w-[70%] `, data.darkBG ? 'text-[var(--color-grey-5)]' : '')}>
                            {data?.sub_title_one || 'See How Retailers Grow With DMART Retailer Club'}
                        </Typography>
                    </WordReveal>

                    <div className='hidden md:flex'>
                        <FadeInReveal>
                            <Button darkBGText={data.darkBG}
                                title={data?.section_cta?.title || 'Learn About The Club'}
                            />
                        </FadeInReveal>

                    </div>

                </div>
            </div>

            {/* Mobile Swiper */}
            {isMobile ? (
                <div className="mobile-slider-container">
                    <Swiper
                        onSwiper={(swiper) => { swiperRef.current = swiper; }}
                        modules={[Autoplay, Pagination]}
                        spaceBetween={16}
                        slidesPerView={1.2}
                        centeredSlides={false}
                        speed={1800}
                        autoplay={{
                            delay: 5000,
                            disableOnInteraction: false,
                        }}
                        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                        className="pb-12"
                    >
                        {stories.map((story, index) => (
                            <SwiperSlide key={story.id || index}>
                                <div
                                    className={`relative rounded-2xl overflow-hidden bg-white transition-all duration-300 ${index === activeIndex ? '' : 'opacity-60'
                                        }`}
                                >
                                    <div className="relative h-[420px]">
                                        {/* Background Image */}
                                        <Image
                                            src={story.media_mobile?.url || story.media_desktop?.url || ''}
                                            alt={story.media_mobile?.alternativeText || story.title || 'Success Story'}
                                            className="absolute inset-0 w-full h-full object-cover"
                                            fill
                                            sizes="(max-width: 768px) 100vw, 33vw"
                                        />

                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                                        {/* Content Overlay */}
                                        <div className="absolute bottom-0 left-0 right-0 md:p-6 p-4 text-white">
                                            {story.slug ? (
                                                <Link href={story.slug} target="_blank">
                                                    <div className={clsx(data?.sub_title_two ? "mb-2" : "")}>
                                                        <Typography variant='body-s'>{data?.sub_title_two || ''}</Typography>
                                                    </div>
                                                    <div className={story.title ? 'md:mb-3 mb-2 flex items-center gap-1' : ''} >
                                                        <Typography variant='body-xl' >{story.title}</Typography>
                                                        <div className='md:hidden'>
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                                <path d="M6 18L18 6" stroke="#F8F8F8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                                <path d="M8.25 6H18V15.75" stroke="#F8F8F8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                            </svg>
                                                        </div>
                                                    </div>

                                                    <Typography variant='body-m'>{story.description}</Typography>
                                                </Link>
                                            ) : (
                                                <div>
                                                    <div className="mb-2">
                                                        <Typography variant='body-s'>{data?.sub_title_two || ''}</Typography>
                                                    </div>
                                                    <Typography variant='body-xl' className='mb-3'>{story.title}</Typography>
                                                    <Typography variant='body-m'>{story.description}</Typography>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            ) : (
                /* Desktop Cards Container */
                <div className="desktop-slider-container flex gap-4 h-96">
                    {stories.map((story, index) => (
                        <div
                            key={story.id || index}
                            className={clsx(`relative cursor-pointer transition-all duration-700 ease-in-out rounded-2xl overflow-hidden  ${index === activeIndex
                                ? 'flex-[3] md:flex-[4]'
                                : 'flex-[1]'
                                } `, data.darkBG ? 'bg-transparent' : 'bg-white')}
                            onClick={() => handleCardClick(index)}
                            data-scroll
                        >
                            <div className='stories-main-wrapper flex gap-10 h-full items-center'>
                                {/* Image - Always visible */}
                                <div className={`story-image-wrapper flex-shrink-0 transition-all duration-700 ${index === activeIndex
                                    ? 'w-[250px] h-full'
                                    : 'w-[170px] h-full'
                                    }`}>
                                    <Image
                                        src={story.media_desktop?.url || story.media_mobile?.url || ''}
                                        alt={story.media_desktop?.alternativeText || story.title || 'Success Story'}
                                        className={`object-cover rounded-lg transition-all duration-700 ${index === activeIndex
                                            ? 'w-[250px] h-full'
                                            : 'w-[170px] h-full opacity-60'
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
                                        <Typography variant='body-xl' className={clsx(`pb-3 `, data.darkBG ? 'text-[var(--color-grey-5)]' : '')}>{story.title}</Typography>
                                        <Typography variant='body-m' className={clsx(`pb-4 opacity-[0.7] md:w-[90%] `, data.darkBG ? 'text-[var(--color-grey-5)]' : '')}>{story.description}</Typography>

                                        <ButtonLine title={story.cta_title || 'Learn More'} href={story.slug} darkBGText={data.darkBG} className='w-fit uppercase' />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Mobile CTA */}
            <div className="md:hidden mt-8 text-left">
                <Button darkBGText={data.darkBG} title={data?.section_cta?.title.toUpperCase() || 'LEARN ABOUT THE CLUB'}></Button>
            </div>
        </div>
    );
};

export default RetailerSuccessSlider;