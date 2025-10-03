"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode, Thumbs } from 'swiper/modules';
// Import Swiper type
import type { Swiper as SwiperType } from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import Typography from './typography';
import clsx from "clsx";
import { FadeInReveal, SplitTextReveal, WordReveal } from './ScrollReveal';

interface TestimonialData {
    id?: number;
    title?: string | null;
    sub_title: string | null;
    featured_testimonials?: Array<{
        id?: number;
        documentId?: string;
        owner_name?: string;
        shop_name?: string;
        shop_type?: string;
        description?: string;
        media_desktop?: {
            id: number;
            documentId: string;
            url: string;
            alternativeText: string | null;
            mime: string;
            ext: string;
            isUrlSigned?: boolean;
        }
        media_mobile?: {
            id: number;
            documentId: string;
            url: string;
            alternativeText: string | null;
            mime: string;
            ext: string;
            isUrlSigned?: boolean;
        }
    }>;
}

interface TestimonialProps {
    data: TestimonialData;
}

// Add the pulse animation styles
const pulseStyles = `
    @keyframes testimonialPulse {
        0% {
            transform: translate(-50%, -50%) scale(1);
            
        }
        50% {
            transform: translate(-50%, -50%) scale(1.3);
            
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            
        }
    }
    
    .testimonial-pulse-active {
        position: relative;
    }
    
    .testimonial-pulse-active::after {
        content: "";
        position: absolute;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: var(--color-violet-5);
        top: 55%;
        left: 50%;
        z-index: -1;
        animation: testimonialPulse 2s ease-in-out infinite;
    }

    .swiper-wrapper {
        transition-timing-function: linear !important;
        -webkit-transition-timing-function: linear !important;
        -o-transition-timing-function: linear !important;
    }

     .swiper-free-mode>.swiper-wrapper {
        transition-timing-function: linear !important;
    }
`;

const TestimonialSlider: React.FC<TestimonialProps> = ({ data }) => {
    const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isMounted, setIsMounted] = useState(false);

    const testimonials = data?.featured_testimonials || [];

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        // Add styles to head when component mounts
        if (typeof document !== 'undefined') {
            const styleElement = document.createElement('style');
            styleElement.innerHTML = pulseStyles;
            document.head.appendChild(styleElement);

            return () => {
                document.head.removeChild(styleElement);
            };
        }
    }, []);

    if (!testimonials.length) {
        return null;
    }

    return (
        <>
            <div className="w-full !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
                <FadeInReveal>
                    <div className='w-full'>
                        <div className='custom-container mx-auto'>
                            {/* Header */}
                            <div className='mb-12 md:mb-16'>
                                <SplitTextReveal splitType="words" stagger={0.05}>
                                    <Typography variant='h2-s' className={clsx(`mb-2 uppercase text-gray-500 text-sm font-semibold tracking-wider`)}>
                                        {data?.title || 'TESTIMONIALS'}
                                    </Typography>
                                </SplitTextReveal>

                                <WordReveal stagger={0.1} duration={0.6}>
                                    <Typography variant='h2-m' className={clsx(`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 md:w-[70%]`)}>
                                        {data?.sub_title || 'Hear It From Our Retailers'}
                                    </Typography>
                                </WordReveal>
                            </div>

                            <div className="w-full md:w-[95%] lg:w-[80%] mx-auto">
                                <div className='flex gap-6 items-center'>
                                    <Swiper
                                        modules={[Autoplay, Thumbs, FreeMode]}
                                        thumbs={{
                                            swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null
                                        }}
                                        loop={false}
                                        spaceBetween={30}
                                        slidesPerView={1}
                                        speed={1200}
                                        autoplay={{
                                            delay: 3000,
                                            disableOnInteraction: false,
                                        }}
                                        breakpoints={{
                                            300: {
                                                slidesPerView: 1.2,
                                                spaceBetween: 20,
                                            },
                                            768: {
                                                slidesPerView: 1,
                                                spaceBetween: 30,
                                            },
                                            1024: {
                                                slidesPerView: 1,
                                                spaceBetween: 30,
                                            },
                                        }}
                                        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                                        className="main-testimonial-swiper"
                                    >
                                        {testimonials.map((testimonial, index) => (
                                            <SwiperSlide key={testimonial.id || index}>
                                                <div className={clsx('w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-7', activeIndex === index ? 'opacity-100' : 'opacity-50')}>
                                                    <div className='main_image_wrapper w-full h-[250px] md:w-80 md:h-[300px]'>
                                                        {testimonial?.media_desktop?.url ? (
                                                            <Image
                                                                src={testimonial.media_desktop.url}
                                                                alt={testimonial.media_desktop.alternativeText || testimonial.owner_name || 'Testimonial'}
                                                                width={300}
                                                                height={300}
                                                                className='md:max-w-none w-full h-full object-cover rounded-3xl '
                                                            />
                                                        ) : (
                                                            <div className='w-[80px] h-[80px] rounded-[50%] bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mt-7'>
                                                                <span className='text-white text-xl font-bold'>
                                                                    {testimonial.owner_name?.charAt(0) || 'T'}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className='content_wrapper'>
                                                        <div className="description">
                                                            <Typography variant='body-xl' className='mb-5' dangerouslySetInnerHTML={{ __html: testimonial.description ?? "" }}></Typography>
                                                        </div>
                                                        <Typography variant='body-m' className=''>{testimonial.owner_name}</Typography>
                                                        <Typography variant='body-s' className='opacity-60'>{testimonial.shop_name}</Typography>
                                                        <Typography variant='body-s' className='opacity-60'>{testimonial.shop_type}</Typography>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                </div>
                            </div>
                        </div>

                        <div className='hidden md:block'>
                            <div className='mt-16 relative after:content-empty after:block after:w-full after:h-[1px] after:border-t-[var(--color-violet-10)] after:border-b-[var(--color-violet-10)] after:border-b-[1px] after:absolute after:top-[16px]'>
                                {isMounted && (
                                    <Swiper
                                        modules={[FreeMode, Thumbs]}
                                        onSwiper={setThumbsSwiper}
                                        freeMode={true}
                                        watchSlidesProgress={true}
                                        className="testimonial-thumbs-swiper"
                                        slidesPerView={5}
                                        loop={false}
                                        centeredSlides={false}
                                    >
                                        {testimonials.map((testimonial, index) => (
                                            <SwiperSlide key={testimonial.id || index} className='pt-0'>
                                                <div className='testimonial_thumb_main_wrapper flex flex-col gap-7 items-center justify-center text-center pt-3'>
                                                    <span className={clsx(
                                                        'w-2.5 h-2.5 cursor-pointer rounded-full transition-colors duration-300',
                                                        activeIndex === index
                                                            ? 'bg-[var(--color-violet-40)] testimonial-pulse-active'
                                                            : 'bg-[var(--color-violet-10)]'
                                                    )}></span>
                                                    <div className="name_desgnation_wrapper">
                                                        <Typography variant='body-m' className={clsx(activeIndex === index ? 'text-[var(--color-foreground)]' : 'text-[var(--color-grey-20)]')}>{testimonial.owner_name}</Typography>
                                                        <Typography variant='body-s' className='opacity-60'>{testimonial.shop_name}</Typography>
                                                        <Typography variant='body-s' className='opacity-60'>{testimonial.shop_type}</Typography>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                )}
                            </div>
                        </div>
                    </div>
                </FadeInReveal>
            </div>
        </>

    );
}

export default TestimonialSlider;