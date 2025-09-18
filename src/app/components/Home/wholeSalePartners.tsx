"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Plus, Minus } from 'lucide-react';
import Typography from '../typography';
import { SplitTextReveal, WordReveal } from '../ScrollReveal';
import ButtonLine from "../ui/ButtonLineAnimation"
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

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
    const [isAutoPlay] = useState(true);
    const [isPaused, setIsPaused] = useState(false);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [hasAnimated, setHasAnimated] = useState(false);

    // Refs for timing
    const startTimeRef = useRef<number>(Date.now());
    const pausedTimeRef = useRef<number>(0);
    const animationFrameRef = useRef<number | null>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
    const accordionItemRefs = useRef<(HTMLDivElement | null)[]>([]);
    const accordionContainerRef = useRef<HTMLDivElement>(null);

    // Configuration
    const AUTOPLAY_DURATION = 5000; // 5 seconds per item
    const TRANSITION_DURATION = 400; // Smooth transition duration in ms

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

    // Scroll-triggered animation for accordion items
    useEffect(() => {
        // Only run if we haven't animated yet
        if (hasAnimated) return;

        // Initially hide all accordion items
        gsap.set(accordionItemRefs.current.filter(Boolean), {
            opacity: 0,
            x: 100
        });

        // Create ScrollTrigger for the accordion container
        const scrollTrigger = ScrollTrigger.create({
            trigger: accordionContainerRef.current,
            start: "top 80%", // Start when top of container is 80% from top of viewport
            onEnter: () => {
                // Animate accordion items from right one by one
                gsap.to(accordionItemRefs.current.filter(Boolean), {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    ease: "power1.in",
                    stagger: 0.15,
                    onComplete: () => {
                        setHasAnimated(true);
                    }
                });
            },
        });

        // Cleanup
        return () => {
            scrollTrigger.kill();
        };
    }, [hasAnimated]);

    // Calculate dynamic height for smooth transitions
    const getContentHeight = (index: number) => {
        if (!contentRefs.current[index]) return '0px';
        return `${contentRefs.current[index].scrollHeight}px`;
    };

    // Move to next accordion with smooth transition
    const moveToNextAccordion = useCallback(() => {
        setIsTransitioning(true);
        const nextIndex = (activeIndex + 1) % accordionData.length;

        // Add a small delay to prevent jitter
        setTimeout(() => {
            setActiveIndex(nextIndex);
            setTimeout(() => {
                setIsTransitioning(false);
            }, TRANSITION_DURATION);
        }, 50);
    }, [activeIndex, accordionData.length]);

    // Start timer function - wrapped in useCallback to prevent recreation
    const startTimer = useCallback(() => {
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
    }, [activeIndex, moveToNextAccordion]);

    // Handle accordion click
    const handleAccordionClick = (index: number) => {
        if (index !== activeIndex && !isTransitioning) {
            // Clear existing timeout
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }

            setIsTransitioning(true);

            // Small delay for smoother transition
            setTimeout(() => {
                setActiveIndex(index);
                setTimeout(() => {
                    setIsTransitioning(false);
                }, TRANSITION_DURATION);
            }, 50);
        }
    };

    // Toggle autoplay
    // const toggleAutoPlay = () => {
    //     const newAutoPlayState = !isAutoPlay;
    //     setIsAutoPlay(newAutoPlayState);

    //     if (newAutoPlayState) {
    //         setIsPaused(false);
    //         startTimer();
    //     } else {
    //         setIsPaused(false);
    //         if (timeoutRef.current) {
    //             clearTimeout(timeoutRef.current);
    //             timeoutRef.current = null;
    //         }
    //         // Reset progress bar
    //         const currentProgressBar = document.getElementById(`progressBar${activeIndex}`);
    //         if (currentProgressBar) {
    //             currentProgressBar.style.transition = 'none';
    //             currentProgressBar.style.width = '0%';
    //         }
    //     }
    // };

    // Effect for handling autoplay
    useEffect(() => {
        if (isAutoPlay && !isPaused && !isTransitioning) {
            startTimer();
        }

        // Store current animation frame ref value
        const currentAnimationFrame = animationFrameRef.current;

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
            // Use stored value in cleanup
            if (currentAnimationFrame) {
                cancelAnimationFrame(currentAnimationFrame);
            }
        };
    }, [activeIndex, isAutoPlay, isTransitioning, isPaused, startTimer]);

    return (
        <div className="min-h-screen overflow-hidden">
            <div className="w-full h-full">
                {/* Header */}
                <div className="mb-6 md:mb-12">
                    <SplitTextReveal splitType="words" stagger={0.05}>
                        <Typography variant='h2-s'>WHY DHAMECHA</Typography>
                    </SplitTextReveal>
                    <WordReveal stagger={0.1} duration={0.6}>
                        <Typography variant='h2-m' className='tracking-[-0.24px] md:tracking-[-0.4px] md:w-[50%]'>
                            We&apos;re The Wholesale Partner Who Gets Retail And Partnerships
                        </Typography>
                    </WordReveal>
                </div>

                {/* Main Content */}
                <div id="accordion-container" className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Side - Dynamic Image that changes with accordion (Hidden on mobile) */}
                    <div className="relative h-[400px] lg:h-[500px] overflow-hidden rounded-lg bg-gray-100 hidden lg:block">
                        {/* Image container with fade and slide effect */}
                        {accordionData.map((item, index) => (
                            <div
                                key={item.id}
                                className={`absolute inset-0 transition-all ease-in-out ${index === activeIndex
                                    ? 'opacity-100 translate-x-0 scale-100 z-10'
                                    : index < activeIndex
                                        ? 'opacity-0 -translate-x-full scale-95 z-0'
                                        : 'opacity-0 translate-x-full scale-95 z-0'
                                    }`}
                                style={{
                                    transitionDuration: `${TRANSITION_DURATION * 2}ms`,
                                    transitionDelay: index === activeIndex ? '100ms' : '0ms'
                                }}
                            >
                                <Image
                                    width={500}
                                    height={400}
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
                    <div className="space-y-6" ref={accordionContainerRef}>
                        {accordionData.map((item, index) => (
                            <div
                                key={item.id}
                                ref={(el) => { accordionItemRefs.current[index] = el; }}
                                className={`accordion-item relative cursor-pointer transition-all ${index === activeIndex ? 'opacity-100 active' : 'opacity-60 hover:opacity-80'
                                    }`}
                                style={{
                                    transitionDuration: `${TRANSITION_DURATION}ms`,
                                    transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)'
                                }}
                                onClick={() => handleAccordionClick(index)}
                            >
                                {/* Main Content */}
                                <div
                                    className={`relative pb-5 transition-all ${index === activeIndex
                                        ? 'border-b-2 border-[var(--color-violet-10)] pb-4'
                                        : 'border-b-[1.5px] border-[var(--color-violet-10)]'
                                        }`}
                                    style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
                                >
                                    <div className={`accordion-header flex items-start justify-between`}>
                                        <div className="flex items-start space-x-4 flex-1">
                                            <Typography
                                                variant='body-l'
                                                className={`hidden lg:flex transition-colors ${index === activeIndex
                                                    ? 'text-[var(--color-violet-40)]'
                                                    : 'text-[var(--color-foreground)]'
                                                    }`}
                                                style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
                                            >
                                                {item.number}
                                            </Typography>

                                            <div className='flex-1'>
                                                <div className={`flex items-center justify-between ${index === activeIndex ? 'mb-4 md:mb-3' : ''
                                                    }`}>
                                                    <Typography
                                                        variant='body-l'
                                                        className={`transition-colors ${index === activeIndex
                                                            ? 'text-[var(--color-violet-40)] mb-2'
                                                            : 'text-[var(--color-foreground)]'
                                                            }`}
                                                        style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
                                                    >
                                                        {item.title}
                                                    </Typography>

                                                    {/* Plus/Minus Icon - Only shown on mobile */}
                                                    <div className="lg:hidden ml-4 flex-shrink-0">
                                                        <div className={`w-8 h-8 flex items-center justify-center transition-all ${index === activeIndex
                                                            ? 'text-[var(--color-violet-20)]'
                                                            : 'text-[var(--color-violet-20)]'
                                                            }`}
                                                            style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}>
                                                            {index === activeIndex ? (
                                                                <Minus className="w-5 h-4" />
                                                            ) : (
                                                                <Plus className="w-5 h-5" />
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Expandable Content with smooth height transition */}
                                                <div
                                                    className={`accordion-content overflow-hidden transition-all`}
                                                    style={{
                                                        maxHeight: index === activeIndex ? getContentHeight(index) : '0px',
                                                        opacity: index === activeIndex ? 1 : 0,
                                                        transitionDuration: `${TRANSITION_DURATION}ms`,
                                                        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                                                        transitionProperty: 'max-height, opacity'
                                                    }}
                                                >
                                                    <div
                                                        ref={(el) => { contentRefs.current[index] = el; }}
                                                        className="transition-transform"
                                                        style={{
                                                            transform: index === activeIndex ? 'translateY(0)' : 'translateY(-10px)',
                                                            transitionDuration: `${TRANSITION_DURATION}ms`,
                                                            transitionDelay: index === activeIndex ? '100ms' : '0ms'
                                                        }}
                                                    >
                                                        {/* Mobile Image - Only shown on mobile when accordion is active */}
                                                        <div className="lg:hidden mb-4">
                                                            <div className="relative h-48 overflow-hidden rounded-lg bg-gray-100">
                                                                <Image
                                                                    width={320}
                                                                    height={300}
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

                                                        <Typography variant='body-m' className='text-[var(--color-grey-60)] mb-4'>
                                                            {item.description}
                                                        </Typography>

                                                        {item.linkText && (
                                                            <ButtonLine title={item.linkText}></ButtonLine>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Progress Bar - Only for active item */}
                                    {index === activeIndex && isAutoPlay && (
                                        <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-[var(--color-violet-5)]">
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