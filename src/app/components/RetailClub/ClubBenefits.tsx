"use client";

import React, { useEffect, useRef, useState } from "react";
import Typography from "../typography";
import type { ClubBenefitsData } from "@/types/retailClub/club-benefits.type"
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface ClubBenefitsProps {
    data: ClubBenefitsData;
}

const DESKTOP_BREAKPOINT = 1024;

const ClubBenefits: React.FC<ClubBenefitsProps> = (({ data }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const card1Ref = useRef<HTMLDivElement>(null);
    const card2Ref = useRef<HTMLDivElement>(null);
    const card3Ref = useRef<HTMLDivElement>(null);
    const card4Ref = useRef<HTMLDivElement>(null);
    const [isDesktop, setIsDesktop] = useState(false);

    // Check if viewport is desktop
    useEffect(() => {
        const checkIsDesktop = () => {
            setIsDesktop(window.innerWidth >= DESKTOP_BREAKPOINT);
        };

        checkIsDesktop();
        window.addEventListener("resize", checkIsDesktop);

        return () => {
            window.removeEventListener("resize", checkIsDesktop);
        };
    }, []);

    // GSAP Animation - Desktop only
    useEffect(() => {
        if (!isDesktop || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            gsap.to([card1Ref.current, card2Ref.current, card3Ref.current, card4Ref.current], {
                y: -70,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 20%",
                    end: "top -15%",
                    scrub: true,
                    markers: false,
                }
            });
        }, sectionRef);

        return () => ctx.revert();

    }, [data, isDesktop]);

    if (!isDesktop) {
        return (
            <div className="w-full lg:px-4 lg:py-8">
                {/* Section Header */}
                <div className="text-left mb-6">
                    <Typography variant="h2-s" className="mb-2 uppercase">
                        {data.title}
                    </Typography>
                    <Typography variant="h2-m" className="">
                        {data.sub_title_one}
                    </Typography>
                </div>

                {/* Static Image */}
                <div className="w-full flex justify-center mb-6">
                    <Image
                        src={data.container_media_mobile.url || '/images/DefaultImage.png'}
                        alt=""
                        width={350}
                        height={400}
                        className="w-full max-w-[350px] h-auto object-contain"
                    />
                </div>

                {/* Swiper Slider for Cards */}
                <Swiper
                    className="w-full h-full bg-transparent mt"
                    spaceBetween={30}
                    allowTouchMove={true}
                    centeredSlides={false}
                    loop={true}
                    pagination={{
                        el: `.club-benefits-pagination`,
                        clickable: true,
                        type: 'bullets',
                        renderBullet: function (index, className) {
                            return '<span data-index="' + index + '" class="' + className + '"></span>';
                        },
                    }}
                    breakpoints={{
                        300: {
                            slidesPerView: 1.2,
                            spaceBetween: 20,
                        },
                        768: {
                            slidesPerView: 1.2,
                            spaceBetween: 25,
                        },
                    }}
                    autoplay={true ? {
                        delay: 3000,
                        disableOnInteraction: false,
                    } : false}
                    modules={[Autoplay, Pagination]}
                >
                    {data.section_cards.map((card, index) => (
                        <SwiperSlide key={index} className="w-full h-full">
                            <div className="flex gap-4">
                                <Image
                                    src={card.media_mobile.url || '/images/DefaultImage.png'}
                                    alt=""
                                    width={20}
                                    height={20}
                                    className="w-[40px] h-[40px]"
                                />
                                <div className="mb-3">
                                    <Typography variant="body-xl">{card.cta_title}</Typography>
                                    <Typography variant="body-m">{card.description}</Typography>
                                </div>

                            </div>
                        </SwiperSlide>
                    ))}

                </Swiper>
                <div className="flex justify-center mt-3">
                    <div className='club-benefits-pagination'></div>
                </div>
                <style jsx global> {`
                    @media (max-width: 1023px) {
                        .club-benefits-pagination {
                            position: relative !important;
                            bottom: auto !important;
                            left: auto !important;
                            transform: none !important;
                            display: flex;
                            gap: 8px;
                            justify-content: center;
                            align-items: center;
                        }

                        .club-benefits-pagination .swiper-pagination-bullet {
                            width: 35px;
                            height: 3.5px;
                            background: #D0D0D0;
                            opacity: 1;
                            margin: 0 !important;
                            border-radius: 8px;
                            transition: all 0.3s ease;
                            cursor: pointer;
                        }

                        .club-benefits-pagination .swiper-pagination-bullet-active {
                            background: #501573;
                            width: 70px;
                            border-radius: 4px;
                        }
                    }
                
                `}</style>
            </div>

        );
    }

    // Desktop View with GSAP Animation
    return (
        <div ref={sectionRef} className="w-full [@media(min-width:2000px)]:w-[65%] [@media(min-width:1750px)]:w-[85%] [@media(min-width:1600px)]:mx-auto">
            {/* Section Header */}
            <div className="w-[60%] mx-auto text-center mb-10">
                <Typography variant="h2-s" className="mb-2">{data.title}</Typography>
                <Typography variant="h2-m">{data.sub_title_one}</Typography>
            </div>

            <div className="relative w-full min-h-[650px]">
                <div className="h-full min-h-[650px] flex justify-center items-center">
                    <Image
                        src={data.container_media_desktop.url || '/images/DefaultImage.png'}
                        alt=""
                        width={450}
                        height={650}
                        className="h-[550px]"
                    />
                </div>
                <div className="absolute w-full h-full top-0">
                    <div
                        ref={card1Ref}
                        className="w-[20%] rounded-2xl bg-[var(--color-violet-5)] px-3.5 py-3.5 absolute left-[12%] top-[10%]"
                    >
                        <Image
                            src={data.section_cards[0].media_desktop.url || '/images/DefaultImage.png'}
                            alt=""
                            width={50}
                            height={50}
                        />
                        <Typography variant="body-xl">{data.section_cards[0].cta_title}</Typography>
                        <Typography variant="body-m">{data.section_cards[0].description}</Typography>
                    </div>
                    <div
                        ref={card2Ref}
                        className="w-[20%] rounded-2xl bg-[var(--color-violet-5)] px-3.5 py-3.5 absolute left-[17%] bottom-0 border border-[var(--color-violet-40)]"
                    >
                        <Image
                            src={data.section_cards[1].media_desktop.url || '/images/DefaultImage.png'}
                            alt=""
                            width={50}
                            height={50}
                        />
                        <Typography variant="body-xl">{data.section_cards[1].cta_title}</Typography>
                        <Typography variant="body-m">{data.section_cards[1].description}</Typography>
                    </div>
                    <div
                        ref={card3Ref}
                        className="w-[20%] rounded-2xl bg-[var(--color-violet-5)] px-3.5 py-3.5 absolute right-[17%] top-0 border border-[var(--color-violet-40)]"
                    >
                        <Image
                            src={data.section_cards[2].media_desktop.url || '/images/DefaultImage.png'}
                            alt=""
                            width={50}
                            height={50}
                        />
                        <Typography variant="body-xl">{data.section_cards[2].cta_title}</Typography>
                        <Typography variant="body-m">{data.section_cards[2].description}</Typography>
                    </div>
                    <div
                        ref={card4Ref}
                        className="w-[20%] rounded-2xl bg-[var(--color-violet-5)] px-3.5 py-3.5 absolute right-[12%] top-[50%]"
                    >
                        <Image
                            src={data.section_cards[3].media_desktop.url || '/images/DefaultImage.png'}
                            alt=""
                            width={50}
                            height={50}
                        />
                        <Typography variant="body-xl">{data.section_cards[3].cta_title}</Typography>
                        <Typography variant="body-m">{data.section_cards[3].description}</Typography>
                    </div>
                </div>
            </div>
        </div>
    );
});

export default ClubBenefits;