"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Plus, Minus } from 'lucide-react';
import Typography from './typography';
import { SplitTextReveal, WordReveal } from './ScrollReveal';
import ButtonLine from "./ui/ButtonLineAnimation"
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface AccordionItem {
    id: number;
    number: string;
    title: string;
    sub_title_one: string;
    sub_title_two: string;
    section_accordions: Array<{
        id: number;
        title: string;
        description: string;
        cta_title: string;
        cta_link: string;
        accordion_media_desktop: {
            url: string;
            alternativeText: string;
        };
        accordion_media_mobile: {
            url: string;
            alternativeText: string;
        }
    }>,
}

interface AccordionProps {
    data: AccordionItem
}

const CustomAccordion: React.FC<AccordionProps> = ({ data }) => {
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
    const AUTOPLAY_DURATION = 10000;
    const TRANSITION_DURATION = 400;

    // Helper function to get valid image URL or fallback
    const getImageUrl = (url: string | undefined | null, fallback: string): string => {
        if (url && url.trim() !== '') {
            return url;
        }
        return fallback;
    };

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
        const nextIndex = (activeIndex + 1) % data.section_accordions.length;

        // Add a small delay to prevent jitter
        setTimeout(() => {
            setActiveIndex(nextIndex);
            setTimeout(() => {
                setIsTransitioning(false);
            }, TRANSITION_DURATION);
        }, 50);
    }, [activeIndex, data.section_accordions.length]);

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
        <>
            <div className=" overflow-hidden">
                <div className="w-full h-auto">
                    {/* Header */}
                    <div className="mb-6 md:mb-12">
                        <SplitTextReveal splitType="words" stagger={0.05}>
                            <Typography variant='h2-s' className='text-[var(--color-grey-60)]'>{data?.title}</Typography>
                        </SplitTextReveal>
                        <WordReveal stagger={0.1} duration={0.6}>
                            <Typography variant='h2-m' className='tracking-[-0.24px] md:tracking-[-0.4px] md:w-[70%] lg:w-[90%] xl:w-[55%]'>
                                {data?.sub_title_one}
                            </Typography>
                        </WordReveal>
                    </div>

                    {/* Main Content */}
                    {data.section_accordions.length > 0 && (
                        <div id="accordion-container" className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                            {/* Left Side - Image */}
                            <div className="relative h-[400px] lg:h-[500px] overflow-hidden rounded-3xl bg-gray-100 hidden lg:block">
                                {data.section_accordions.map((item, index) => {
                                    const desktopImageUrl = getImageUrl(
                                        item?.accordion_media_desktop?.url,
                                        `/images/DefaultImage.png`
                                    );

                                    return (
                                        <div
                                            key={item.id}
                                            className={`absolute inset-0 transition-all ease-in-out ${index === activeIndex
                                                ? 'opacity-100 scale-100 z-10'
                                                : index < activeIndex
                                                    ? 'opacity-0  scale-95 z-0'
                                                    : 'opacity-0  scale-95 z-0'
                                                }`}
                                            style={{
                                                transitionDuration: `${TRANSITION_DURATION * 2}ms`,
                                                transitionDelay: index === activeIndex ? '100ms' : '0ms'
                                            }}
                                        >
                                            <Image
                                                width={500}
                                                height={400}
                                                src={desktopImageUrl}
                                                alt=""
                                                className="w-full h-full object-cover"
                                            />
                                            {/* Gradient overlay for better text visibility */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Right Side - Accordion */}
                            <div className="space-y-6" ref={accordionContainerRef}>
                                {data.section_accordions.map((item, index) => {
                                    const mobileImageUrl = getImageUrl(
                                        item?.accordion_media_mobile?.url,
                                        `/images/DefaultImage.png`
                                    );

                                    return (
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
                                                    ? 'border-b-2 border-[#E3D8FF] pb-4'
                                                    : 'border-b-[2px] border-[#E3D8FF]'
                                                    }`}
                                                style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
                                            >
                                                <div className={`accordion-header flex items-start justify-between`}>
                                                    <div className="flex items-start space-x-4 flex-1">
                                                        <Typography
                                                            variant={index === activeIndex ? 'body-l-bold' : 'body-l'}
                                                            className={`hidden lg:flex transition-colors ${index === activeIndex
                                                                ? 'text-[var(--color-violet-40)]'
                                                                : 'text-grey-20'
                                                                }`}
                                                            style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
                                                        >
                                                            {`0${index + 1}`}
                                                        </Typography>

                                                        <div className='flex-1'>
                                                            <div className={`flex items-center justify-between ${index === activeIndex ? 'mb-4 md:mb-3' : ''
                                                                }`}>
                                                                <Typography
                                                                    variant={index === activeIndex ? 'body-l-bold' : 'body-l'}
                                                                    className={`transition-colors ${index === activeIndex
                                                                        ? 'text-[var(--color-violet-40)] mb-2'
                                                                        : 'text-grey-20 '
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
                                                                        <div className="relative h-[390px] md:h-[450px]  overflow-hidden rounded-lg bg-gray-100">
                                                                            <Image
                                                                                width={320}
                                                                                height={390}
                                                                                src={mobileImageUrl}
                                                                                alt=""
                                                                                className="w-full h-full object-cover md:object-top"
                                                                            />
                                                                            {/* Gradient overlay for better text visibility */}
                                                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                                                                        </div>
                                                                    </div>

                                                                    <Typography variant='body-m' className='!text-[var(--color-grey-40)] mb-4 xl:w-[98%]'>
                                                                        {item?.description}
                                                                    </Typography>

                                                                    {item?.cta_title && (
                                                                        <ButtonLine title={item?.cta_title}></ButtonLine>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Progress Bar - Only for active item */}
                                                {index === activeIndex && isAutoPlay && (
                                                    <div className="absolute bottom-[-1.5px] left-0 right-0 h-0.5 bg-[#E3D8FF]">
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
                                    );
                                })}
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </>

    );
};

export default CustomAccordion;