"use client";

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, FreeMode, Navigation, Thumbs } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import Typography from './typography';
import clsx from "clsx";
import { SplitTextReveal, WordReveal } from './ScrollReveal';

interface TestimonialData {
    id?: number;
    title?: string | null;
    sub_title_one: string | null;
    testimonialData?: Array<{
        id?: number;
        documentId?: string;
        name?: string;
        companyName?: string;
        desgination?: string;
        description?: string;
        desktop_image?: {
            id: number;
            documentId: string;
            url: string;
            alternativeText: string | null;
            mime: string;
            ext: string;
            isUrlSigned?: boolean;
        }
        mobile_image?: {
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

const TestimonialSlider: React.FC<TestimonialProps> = ({ data }) => {
    const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials = data?.testimonialData || [];

    if (!testimonials.length) {
        return null;
    }

    return (
        <div className='w-full'>
            <div className='container mx-auto px-4'>
                {/* Header */}
                <div className='mb-12 md:mb-16'>
                    <SplitTextReveal splitType="words" stagger={0.05}>
                        <Typography variant='h2-s' className={clsx(`mb-2 uppercase text-gray-500 text-sm font-semibold tracking-wider`)}>
                            {data?.title || 'TESTIMONIALS'}
                        </Typography>
                    </SplitTextReveal>

                    <WordReveal stagger={0.1} duration={0.6}>
                        <Typography variant='h2-m' className={clsx(`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 md:w-[70%]`)}>
                            {data?.sub_title_one || 'Hear It From Our Retailers'}
                        </Typography>
                    </WordReveal>
                </div>

                <div className="md:w-[80%] mx-auto">
                    <div className='flex gap-6 items-center'>
                        <Swiper
                            modules={[Autoplay, Thumbs, FreeMode]}
                            thumbs={{
                                swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null
                            }}
                            spaceBetween={30}
                            slidesPerView={1}
                            speed={1200}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false,
                            }}
                            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                            className="main-testimonial-swiper"
                        >
                            {testimonials.map((testimonial, index) => (
                                <SwiperSlide key={testimonial.id || index}>
                                    <div className='w-full mx-auto flex items-center justify-center gap-7'>
                                        <div className='main_image_wrapper md:w-80 md:h-[300px]'>
                                            {testimonial.desktop_image?.url ? (
                                                <Image
                                                    src={testimonial.desktop_image.url}
                                                    alt={testimonial.desktop_image.alternativeText || testimonial.name || 'Testimonial'}
                                                    width={300}
                                                    height={300}
                                                    className='max-w-none h-full object-cover rounded-3xl '
                                                />
                                            ) : (
                                                <div className='w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center'>
                                                    <span className='text-white text-xl font-bold'>
                                                        {testimonial.name?.charAt(0) || 'T'}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        <div className='content_wrapper'>
                                            <div className="description">
                                                <Typography variant='body-xl' className='mb-5' dangerouslySetInnerHTML={{ __html: testimonial.description ?? "" }}></Typography>
                                            </div>
                                            <Typography variant='body-m' className=''>{testimonial.name}</Typography>
                                            <Typography variant='body-s' className='opacity-60'>{testimonial.companyName}</Typography>
                                            <Typography variant='body-s' className='opacity-60'>{testimonial.desgination}</Typography>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                    </div>

                    <div className='pt-16'>
                        <Swiper
                            modules={[FreeMode, Thumbs]}
                            onSwiper={setThumbsSwiper}
                            freeMode={true}
                            watchSlidesProgress={true}
                            className="testimonial-thumbs-swiper"
                            slidesPerView={5}
                            loop={true}
                            centeredSlides={false}
                        >
                            {testimonials.map((testimonial, index) => (
                                <SwiperSlide key={testimonial.id || index}>
                                    <div className='testimonial_thumb_main_wrapper flex flex-col gap-7 items-center text-center'>
                                        <span className={clsx(
                                            'w-2.5 h-2.5 cursor-pointer rounded-full transition-colors duration-300 relative ',
                                            activeIndex === index
                                                ? 'bg-[var(--color-violet-80)]'
                                                : 'bg-[var(--color-violet-10)]'
                                        )}></span>
                                        <div className="name_desgnation_wrapper">
                                            <Typography variant='body-m' className=''>{testimonial.name}</Typography>
                                            <Typography variant='body-s' className='opacity-60'>{testimonial.companyName}</Typography>
                                            <Typography variant='body-s' className='opacity-60'>{testimonial.desgination}</Typography>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}

                        </Swiper>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default TestimonialSlider;