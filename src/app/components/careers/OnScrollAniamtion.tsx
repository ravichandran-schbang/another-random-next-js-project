"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Typography from "../typography";

import type { DisplayData } from "@/types/carrers/OnScrollAnimation.type";

gsap.registerPlugin(ScrollTrigger);

interface OnScrollAnimationProps {
    data: DisplayData;
}

const OnScrollAnimation: React.FC<OnScrollAnimationProps> = ({ data }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const mobileContainerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLElement>(null);
    const mobileTextRef = useRef<HTMLElement>(null);
    const image1Ref = useRef<HTMLDivElement>(null);
    const image2Ref = useRef<HTMLDivElement>(null);
    const image3Ref = useRef<HTMLDivElement>(null);
    const mobImageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        const mobileContainer = mobileContainerRef.current;
        const textElement = textRef.current;
        const mobileTextElement = mobileTextRef.current;
        if (!container || !textElement || !mobileTextElement || !mobileContainer) return;

        const isMobile = window.innerWidth < 1024;
        const PIN_START = "top top+=121";



        if (!isMobile) {
            ScrollTrigger.create({
                trigger: container,
                start: PIN_START,
                end: "+=150%",
                pin: true,
                pinSpacing: true,
            });
            const words = textElement.innerText.split(" ");
            textElement.innerHTML = words
                .map((word) => `<span class="word inline-block text-[#CCC]">${word}</span>`)
                .join(" ");

            const wordSpans = textElement.querySelectorAll(".word");
            gsap.to(wordSpans, {
                color: "#1E1E1E",
                ease: "none",
                stagger: {
                    each: 0.1,
                },
                scrollTrigger: {
                    trigger: container,
                    start: PIN_START,
                    end: "+=100%",
                    scrub: true,
                },
            });

            // Image animations - sequential timeline
            const mainTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: PIN_START,
                    end: "+=150%",
                    scrub: 1,
                }
            });

            // Top right image - first
            if (image1Ref.current) {
                mainTimeline.fromTo(
                    image1Ref.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
                    0
                );
            }

            // Left middle image - second
            if (image2Ref.current) {
                mainTimeline.fromTo(
                    image2Ref.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
                    1
                );
            }

            // Bottom right image - third
            if (image3Ref.current) {
                mainTimeline.fromTo(
                    image3Ref.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
                    2
                );
            }
        } else {
            const mobWords = mobileTextElement.innerText.split(" ");
            mobileTextElement.innerHTML = mobWords
                .map((word) => `<span class="word inline-block text-[#CCC]">${word}</span>`)
                .join(" ");

            const mobWordSpans = mobileTextElement.querySelectorAll(".word");
            gsap.to(mobWordSpans, {
                color: "#1E1E1E",
                ease: "none",
                stagger: {
                    each: 0.1,
                },
                scrollTrigger: {
                    trigger: mobileContainer,
                    start: "top 90%",
                    end: "bottom 65%",
                    scrub: true,
                },
            });

            if (mobImageRef.current) {
                gsap.to(mobImageRef.current, {
                    x: "-50%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: mobileContainer,
                        start: "40% 80%",
                        end: "bottom 60%",
                        scrub: true,
                    }
                })
            }

        }


        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, [data.description]);

    return (
        <>
            <div className="hidden lg:block custom-container mx-auto">
                <div
                    ref={containerRef}
                    className="w-full lg:h-[calc(100dvh)]  flex justify-center items-center relative"
                >

                    {/* Top right image */}
                    {data.section_medias_desktop[0] && (
                        <div
                            ref={image1Ref}
                            className="absolute top-[2%] left-[50%] w-[350px] h-[230px] opacity-0 "
                        >
                            <Image
                                src={data.section_medias_desktop[0].url}
                                fill
                                alt=""
                                className="object-cover rounded-2xl"
                            />
                        </div>
                    )}

                    {/* Bottom left image */}
                    {data.section_medias_desktop[1] && (
                        <div
                            ref={image2Ref}
                            className="absolute top-[50%] translate-y-[-50%] left-[0%] w-[350px] h-[230px]  opacity-0 "
                        >
                            <Image
                                src={data.section_medias_desktop[1].url}
                                fill
                                alt=""
                                className="object-cover rounded-2xl"
                            />
                        </div>
                    )}

                    {/* Bottom right image */}
                    {data.section_medias_desktop[2] && (
                        <div
                            ref={image3Ref}
                            className="absolute bottom-40 right-[0%] w-[350px] h-[230px] opacity-0 "
                        >
                            <Image
                                src={data.section_medias_desktop[2].url}
                                fill
                                alt=""
                                className="object-cover rounded-2xl"
                            />
                        </div>
                    )}

                    <div className="lg:w-[38%] lg:mx-auto h-auto text-center [@media(min-width:1600px)]:mb-[100px] z-10">
                        {data.description && (
                            <div>
                                <Typography
                                    ref={textRef}
                                    variant="body-xl"
                                >
                                    {data.description}
                                </Typography>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="lg:hidden w-full overflow-hidden">
                <div ref={mobileContainerRef} className="w-full relative ">
                    <div className="w-full mb-8 text-center custom-container mx-auto">
                        <div>
                            <Typography
                                ref={mobileTextRef}
                                variant="body-xl"
                            >
                                {data.description}
                            </Typography>
                        </div>
                    </div>
                    <div className="w-full flex gap-4 pl-2" ref={mobImageRef}>
                        {data.section_medias_mobile.map((media, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 w-[45%] h-[130px]"
                            >
                                <Image
                                    src={media.url}
                                    alt=""
                                    height={200}
                                    width={200}
                                    className="h-full w-full object-cover rounded-lg"
                                />
                            </div>
                        ))}
                    </div>


                </div>
            </div>
        </>
    );
}

export default OnScrollAnimation;