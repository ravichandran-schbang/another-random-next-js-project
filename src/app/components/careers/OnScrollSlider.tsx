"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Typography from "../typography";
import type { SliderData } from "@/types/carrers/OnScrollSlider.type";
import Image from "next/image";

// Register GSAP plugin
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface SliderImage {
    url: string;
    [key: string]: unknown;
}

interface OnScrollSliderProps {
    data?: SliderData;
}

const OnScrollImageSlider: React.FC<OnScrollSliderProps> = ({ data }) => {
    const upperContainerDesktopRef = useRef<HTMLDivElement>(null);
    const bottomContainerDesktopRef = useRef<HTMLDivElement>(null);
    const upperContainerMobileRef = useRef<HTMLDivElement>(null);
    const bottomContainerMobileRef = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLDivElement>(null);

    const duplicateImagesRight = (images: SliderImage[], duplicateCount: number = 3): SliderImage[] => {
        if (!images || images.length === 0) return [];

        const result: SliderImage[] = [];
        for (let i = 0; i < duplicateCount; i++) {
            result.push(...images);
        }
        return result;
    };

    const duplicateImagesLeft = (images: SliderImage[], duplicateCount: number = 3): SliderImage[] => {
        if (!images || images.length === 0) return [];

        const result: SliderImage[] = [];
        for (let i = 0; i < duplicateCount - 1; i++) {
            result.push(...images);
        }
        result.push(...images);
        return result;
    };

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Upper container - slides left
            gsap.to(upperContainerDesktopRef.current, {
                x: "-30%",
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 65%",
                    end: "bottom top",
                    scrub: 1,
                }
            });

            // Bottom container - slides right, starting from negative position
            gsap.fromTo(bottomContainerDesktopRef.current,
                {
                    x: "-30%"
                },
                {
                    x: "0%", // Move to the right
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 65%",
                        end: "bottom top",
                        scrub: 1,
                    }
                }
            );

            if (upperContainerMobileRef.current) {
                gsap.to(upperContainerMobileRef.current, {
                    x: "-80%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1,
                    }
                });
            }

            if (bottomContainerMobileRef.current) {
                gsap.fromTo(bottomContainerMobileRef.current,
                    {
                        x: "-80%"
                    },
                    {
                        x: "0%",
                        ease: "none",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1,
                        }
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, [data]);

    // Duplicate images based on movement direction
    const sliderOneDesktopImages = duplicateImagesRight(data?.slider_one_media_desktop || [], 3);
    const sliderTwoDesktopImages = duplicateImagesLeft(data?.slider_two_media_desktop || [], 3);
    const sliderOneMobileImages = duplicateImagesRight(data?.slider_one_media_mobile || [], 3);
    const sliderTwoMobileImages = duplicateImagesLeft(data?.slider_two_media_mobile || [], 3);

    return (
        <div ref={sectionRef} className="w-full h-full">
            {/* Section header */}
            <div className="custom-container text-center mb-10">
                <Typography variant="h2-m" className="">
                    {data?.title}
                </Typography>
            </div>

            <div className="overflow-hidden w-full h-full">
                {/* Desktop slider - hidden on mobile */}
                <div className="hidden md:block w-full">
                    <div
                        ref={upperContainerDesktopRef}
                        className="flex w-full gap-6 h-[300px] upper-image-container mb-10"
                    >
                        {sliderOneDesktopImages.map((item, index) => (
                            <div key={`desktop-upper-${index}`} className="flex-shrink-0">
                                <Image
                                    src={item.url}
                                    alt=""
                                    width={200}
                                    height={200}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                    <div
                        ref={bottomContainerDesktopRef}
                        className="flex w-full h-[300px] gap-6 Bottom-image-container"
                    >
                        {sliderTwoDesktopImages.map((item, index) => (
                            <div key={`desktop-bottom-${index}`} className="flex-shrink-0">
                                <Image
                                    src={item.url}
                                    alt=""
                                    width={200}
                                    height={200}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mobile slider - hidden on desktop */}
                <div className="block md:hidden">
                    <div ref={upperContainerMobileRef} className="flex w-full h-[300px] gap-4 upper-image-container mb-10">
                        {sliderOneMobileImages.map((item, index) => (
                            <div key={`mobile-upper-${index}`} className="flex-shrink-0">
                                <Image
                                    src={item.url}
                                    alt=""
                                    width={200}
                                    height={200}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                    <div ref={bottomContainerMobileRef} className="flex w-full h-[300px] gap-4 Bottom-image-container">
                        {sliderTwoMobileImages.map((item, index) => (
                            <div key={`mobile-bottom-${index}`} className="flex-shrink-0">
                                <Image
                                    src={item.url}
                                    alt=""
                                    width={200}
                                    height={200}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OnScrollImageSlider;