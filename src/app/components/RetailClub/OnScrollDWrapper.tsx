"use client";

import type { BannerData } from "@/types/Banner.type"
import React, { useRef, useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Banner from "../Banner"
import ClubBenefits from "../RetailClub/ClubBenefits"
import type { ClubBenefitsData } from "@/types/retailClub/club-benefits.type"

interface WrapperDataProps {
    BannerData: BannerData
    clubBenefitsData: ClubBenefitsData
}

gsap.registerPlugin(ScrollTrigger)

const WrapperData: React.FC<WrapperDataProps> = (({ BannerData, clubBenefitsData }) => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const dWrapperRef = useRef<HTMLDivElement>(null);
    const clubBenefitsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const dWrapper = dWrapperRef.current;
        const clubBenefits = clubBenefitsRef.current;

        if (!section || !dWrapper || !clubBenefits) return;

        gsap.set(clubBenefits, {
            y: 500,
            // opacity: 0,
        });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                scrub: 0.5,
                pin: true,
                pinSpacing: true,
                markers: false,
            },
        });

        tl.fromTo(dWrapper,
            {
                width: 0,
                height: 0,
            },
            {
                width: window.innerWidth,
                height: window.innerHeight,
                duration: 1,
                ease: "power1.inOut",
            }
        );

        tl.fromTo(dWrapper, {
            borderRadius: "16px 300px 300px 16px"
        }, {
            borderRadius: "0px 0px 0px ppx"
        },
            0.65
        )

        tl.fromTo(clubBenefits,
            {
                y: 500,
                // opacity: 0,
            },
            {
                y: 0,
                // opacity: 1,
                duration: 0.8,
                ease: "power2.inOut",
            },
            0.3
        );

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return (
        <>
            <div className="gsap_main_wrapper relative h-screen overflow-hidden pt-[105px] lg:pt-[125px]" ref={sectionRef}>
                <div
                    ref={dWrapperRef}
                    className="d_wrapper absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none overflow-hidden"
                    style={{
                        width: "300px",
                        height: "200px",
                        backgroundColor: "white",
                        borderRadius: "16px 300px 300px 16px",
                    }}
                >
                    {(clubBenefitsData.section_cards && clubBenefitsData.section_cards.length > 0) && (
                        <div
                            ref={clubBenefitsRef}
                            className="min-w-screen absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"
                        >
                            <ClubBenefits data={clubBenefitsData} />
                        </div>
                    )}
                </div>
                <div className="w-full px-[0px] md:px-[40px] mx-auto lg:!pt-[15px] !pb-[40px] lg:!pb-[60px]">
                    <Banner data={BannerData} heroBanner={false} />
                </div>
            </div>
        </>
    );
});

export default WrapperData;