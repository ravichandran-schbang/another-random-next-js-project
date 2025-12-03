"use client";

import React, { useEffect, useRef } from "react";
import Typography from "../typography";
import type { ClubBenefitsData } from "@/types/retailClub/club-benefits.type"
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

interface ClubBenefitsProps {
    data: ClubBenefitsData;
}

const ClubBenefits: React.FC<ClubBenefitsProps> = (({ data }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const card1Ref = useRef<HTMLDivElement>(null);
    const card2Ref = useRef<HTMLDivElement>(null);
    const card3Ref = useRef<HTMLDivElement>(null);
    const card4Ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const ctx = gsap.context(() => {
            gsap.to([card1Ref.current, card2Ref.current, card3Ref.current, card4Ref.current], {
                y: -50,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 25%",
                    end: "top top",
                    scrub: 1.2,
                }
            });
        }, sectionRef);

        return () => ctx.revert();

    }, [data])

    return (
        <>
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
                            className="w-[20%] rounded-2xl bg-[var(--color-violet-5)] px-3.5 py-3.5 absolute left-[12%] top-[8%]"
                        >
                            <Image
                                src={data.section_cards[0].media_desktop.url || '/images/DefaultImage.png'}
                                alt=""
                                width={50}
                                height={50}
                            />
                            <Typography variant="body-xl">{data.section_cards[0].cta_title}</Typography>
                            <Typography variant="body-m" >{data.section_cards[0].description}</Typography>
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
                            <Typography variant="body-m" >{data.section_cards[1].description}</Typography>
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
                            <Typography variant="body-m" >{data.section_cards[2].description}</Typography>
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
                            <Typography variant="body-m" >{data.section_cards[3].description}</Typography>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
});

export default ClubBenefits;