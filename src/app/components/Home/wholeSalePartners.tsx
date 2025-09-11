"use client"

import React, { useState, useEffect, useRef } from 'react';
import { ChevronRight, Play, Pause, Plus, Minus } from 'lucide-react';
import Typography from '../typography';

interface AccordionItem {
    id: string;
    number: string;
    title: string;
    description: string;
    linkText?: string;
    image: string;
}

const CustomAccordion: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoPlay, setIsAutoPlay] = useState(true);
    const [isPaused, setIsPaused] = useState(false);

    // Refs for timing
    const startTimeRef = useRef<number>(Date.now());
    const pausedTimeRef = useRef<number>(0);
    const animationFrameRef = useRef<number | null>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    // Configuration
    const AUTOPLAY_DURATION = 10000; // 10 seconds per item to match jQuery version

    // Sample data - replace with your actual content
    const accordionData: AccordionItem[] = [
        {
            id: '01',
            number: '01',
            title: 'Tailored support for retailers',
            description: 'From regionally tailored offers to the exclusive DMART Retail Club, we give you pricing, products, and promotions that actually sell.',
            linkText: 'VIEW RETAILER ZONE',
            image: '/slide1.png'
        },
        {
            id: '02',
            number: '02',
            title: 'Stronger visibility for suppliers',
            description: 'Connect with thousands of retailers and distributors. Showcase your products to a wider audience and grow your business exponentially.',
            linkText: 'EXPLORE SUPPLIER HUB',
            image: '/slide2.png'
        },
        {
            id: '03',
            number: '03',
            title: 'Smarter shelves for better sales',
            description: 'Optimize your inventory with data-driven insights. Stock what sells and minimize waste with our intelligent shelf management system.',
            linkText: 'LEARN MORE',
            image: '/slide3.png'
        },
        {
            id: '04',
            number: '04',
            title: 'Supplier trade weeks',
            description: 'Special promotional periods designed to boost sales and visibility. Connect with buyers during peak trading opportunities.',
            linkText: 'VIEW CALENDAR',
            image: '/slide4.png'
        },
        {
            id: '05',
            number: '05',
            title: 'A family business built on trust and values',
            description: 'Three generations of expertise in wholesale distribution. We understand your business because we\'ve been where you are.',
            linkText: 'OUR STORY',
            image: '/slide2.png'
        }
    ];

    // Start timer function
    const startTimer = () => {
        // Reset timer values
        startTimeRef.current = Date.now();
        pausedTimeRef.current = 0;
        setIsPaused(false);

        // Clear any existing timeout
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        // Reset all progress bars
        const allProgressBars = document.querySelectorAll('.progress-bar-custom');
        allProgressBars.forEach((bar) => {
            (bar as HTMLElement).style.transition = 'none';
            (bar as HTMLElement).style.width = '0%';
        });

        // Get current progress bar
        const currentProgressBar = document.getElementById(`progressBar${activeIndex}`);
        if (currentProgressBar) {
            // Force browser to apply the reset
            void currentProgressBar.offsetHeight;

            // Animate the progress bar using CSS transition
            setTimeout(() => {
                currentProgressBar.style.transition = `width ${AUTOPLAY_DURATION}ms linear`;
                currentProgressBar.style.width = '100%';
            }, 10);
        }

        // Set timeout for moving to next accordion
        timeoutRef.current = setTimeout(() => {
            moveToNextAccordion();
        }, AUTOPLAY_DURATION);
    };

    // Move to next accordion
    const moveToNextAccordion = () => {
        setActiveIndex((prevIndex) => (prevIndex + 1) % accordionData.length);
    };

    // Handle accordion click
    const handleAccordionClick = (index: number) => {
        if (index !== activeIndex) {
            // Clear existing timeout
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }

            // Update active index
            setActiveIndex(index);
        }
    };

    // Toggle autoplay
    const toggleAutoPlay = () => {
        const newAutoPlayState = !isAutoPlay;
        setIsAutoPlay(newAutoPlayState);

        if (newAutoPlayState) {
            setIsPaused(false);
            startTimer();
        } else {
            setIsPaused(false);
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
            // Reset progress bar
            const currentProgressBar = document.getElementById(`progressBar${activeIndex}`);
            if (currentProgressBar) {
                currentProgressBar.style.transition = 'none';
                currentProgressBar.style.width = '0%';
            }
        }
    };

    // Effect for handling autoplay
    useEffect(() => {
        if (isAutoPlay && !isPaused) {
            startTimer();
        }

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [activeIndex, isAutoPlay]);

    return (
        <div className="min-h-screen">
            <div className="w-full h-full">
                {/* Header */}
                <div className="mb-6 md:mb-12">
                    <Typography variant='h2-s'>WHY DHAMECHA</Typography>
                    <Typography variant='h2-m' className='tracking-[-0.24px] md:tracking-[-0.4px] md:w-[50%]'>
                        We're The Wholesale Partner Who Gets Retail And Partnerships
                    </Typography>
                </div>

                {/* Main Content */}
                <div id="accordion-container" className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Side - Dynamic Image that changes with accordion (Hidden on mobile) */}
                    <div className="relative h-[400px] lg:h-[500px] overflow-hidden rounded-lg bg-gray-100 hidden lg:block">
                        {/* Image container with fade and slide effect */}
                        {accordionData.map((item, index) => (
                            <div
                                key={item.id}
                                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === activeIndex
                                    ? 'opacity-100 translate-x-0 scale-100 z-10'
                                    : index < activeIndex
                                        ? 'opacity-0 -translate-x-full scale-95 z-0'
                                        : 'opacity-0 translate-x-full scale-95 z-0'
                                    }`}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        // Fallback for missing images
                                        (e.target as HTMLImageElement).src = `https://via.placeholder.com/800x600/9333ea/ffffff?text=Slide+${index + 1}`;
                                    }}
                                />
                                {/* Gradient overlay for better text visibility */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                            </div>
                        ))}
                    </div>

                    {/* Right Side - Accordion */}
                    <div className="space-y-6">
                        {accordionData.map((item, index) => (
                            <div
                                key={item.id}
                                className={`accordion-item relative cursor-pointer transition-all duration-300 ${index === activeIndex ? 'opacity-100 active' : 'opacity-60 hover:opacity-80'
                                    }`}
                                onClick={() => handleAccordionClick(index)}
                            >
                                {/* Main Content */}
                                <div className={`relative pb-5 ${index === activeIndex ? 'border-b-2 border-[var(--color-violet-10)] pb-4' : 'border-b-[1.5px] border-[var(--color-violet-10)]'
                                    }`}>
                                    <div className={`accordion-header flex items-start justify-between`}>
                                        <div className="flex items-start space-x-4 flex-1">
                                            <Typography variant='body-l' className={`hidden lg:flex ${index === activeIndex ? 'text-[var(--color-violet-40)]' : 'text-[var(--color-foreground)]'}`}> {item.number}</Typography>

                                            <div className='flex-1'>
                                                <div className={`flex items-centerś justify-between ${index === activeIndex ? 'mb-4 md:mb-3' : ''}`} >
                                                    <Typography variant='body-l' className={` ${index === activeIndex ? 'text-[var(--color-violet-40)] mb-2' : 'text-[var(--color-foreground)]'
                                                        }`}>{item.title}</Typography>

                                                    {/* Plus/Minus Icon - Only shown on mobile */}
                                                    <div className="lg:hidden ml-4 flex-shrink-0">
                                                        <div className={`w-8 h-8  flex items-center justify-center transition-all duration-300 ${index === activeIndex
                                                            ? ' text-[var(--color-violet-20)]'
                                                            : 'text-[var(--color-violet-20)]'
                                                            }`}>
                                                            {index === activeIndex ? (
                                                                <Minus className="w-5 h-4" />
                                                            ) : (
                                                                <Plus className="w-5 h-5" />
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Expandable Content */}
                                                <div className={`accordion-content overflow-hidden transition-all duration-300 ${index === activeIndex ? 'max-h-96 opacity-100 active' : 'max-h-0 opacity-0'
                                                    }`}>

                                                    {/* Mobile Image - Only shown on mobile when accordion is active */}
                                                    <div className="lg:hidden mb-4">
                                                        <div className="relative h-48 overflow-hidden rounded-lg bg-gray-100">
                                                            <img
                                                                src={item.image}
                                                                alt={item.title}
                                                                className="w-full h-full object-cover"
                                                                onError={(e) => {
                                                                    // Fallback for missing images
                                                                    (e.target as HTMLImageElement).src = `https://via.placeholder.com/400x300/9333ea/ffffff?text=Slide+${index + 1}`;
                                                                }}
                                                            />
                                                            {/* Gradient overlay for better text visibility */}
                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                                                        </div>
                                                    </div>

                                                    <Typography variant='body-m' className='text-[var(--color-grey-60)] mb-4'>{item.description}</Typography>

                                                    {item.linkText && (
                                                        <button className="inline-flex border-b-[1px] pb-2 items-center text-button-s text-[var(--color-violet-40)]">
                                                            {item.linkText}
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Progress Bar - Only for active item on desktop */}
                                    {index === activeIndex && isAutoPlay && (
                                        <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-[var(--color-violet-5)] ">
                                            <div
                                                id={`progressBar${index}`}
                                                ref={index === activeIndex ? progressBarRef : null}
                                                className="progress-bar-custom h-full bg-[var(--color-violet-80)]"
                                                style={{ width: '0%' }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomAccordion;