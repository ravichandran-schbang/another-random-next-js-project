"use client";

import React, { RefObject, useEffect, useRef } from "react";
import { gsap } from "gsap";
import Image from "next/image";

// Single comprehensive interface
interface BannerData {
    id: number;
    title: string;
    sub_title: string;
    description: string;
    variant: string;
    background_type: string;
    section_logo?: {
        url: string;
    };
    section_cta?: {
        title: string;
        link: string;
    };
    section_media_desktop: {
        url: string;
        alternativeText: string | null;
        mime: string;
    };
    section_media_mobile: {
        url: string;
        alternativeText: string | null;
        mime: string;
    };
    section_pointers?: Array<{
        id: number;
        text: string;
    }>;
    list_icon?: {
        url: string;
        alternativeText: string | null;
        mime: string;
    };
}

interface BannerProps {
    data: BannerData;
    heroBanner?: boolean;
    roundedEdge?: boolean;
    className?: string;
    mainClassName?: string;
    centerVariantDesc?: string
}

import Typography from "@/app/components/typography";
import { FadeInReveal, LineReveal, WordReveal } from "./ScrollReveal";
import Button from "./ui/buttonAnimation";
import clsx from "clsx";

const RenderCenterVariant = ({
    data,
    buttonRef,
    heroBanner,
    centerVariantDesc
}: {
    data: BannerData;
    buttonRef: RefObject<HTMLDivElement | null>;
    heroBanner?: boolean;
    centerVariantDesc?: string;
}) => {
    return (
        <div className={`relative z-10 flex flex-col items-center justify-center h-full px-10 sm:px-10 lg:px-8`}>
            <div className="text-center max-w-4xl mx-auto w-full flex flex-col items-center justify-center">
                {data?.section_logo?.url && (
                    <Image
                        width={200}
                        height={80}
                        alt=""
                        src={data?.section_logo?.url}
                        className="w-auto h-[52px] mb-3"
                    />
                )}

                {data?.sub_title && (
                    <WordReveal stagger={0.05} duration={0.6}>
                        <Typography
                            variant={"h2-s"}
                            className="text-white mb-4 tracking-[1.96px]"
                            dangerouslySetInnerHTML={{ __html: data?.sub_title || "" }}
                        />
                    </WordReveal>
                )}

                <WordReveal stagger={0.05} duration={0.6}>
                    <Typography
                        variant={heroBanner ? "h1" : "h2-l"}
                        className="text-white mb-4"
                        dangerouslySetInnerHTML={{ __html: data?.title || "" }}
                    />
                </WordReveal>

                <LineReveal delay={0.7}>
                    <Typography
                        variant={heroBanner ? "body-l" : "body-m"}
                        className={clsx(
                            "text-white/90 mb-8 max-w-3xl mx-auto",
                            centerVariantDesc
                        )}
                        dangerouslySetInnerHTML={{ __html: data?.description || "" }}
                    />
                </LineReveal>

                {data?.section_cta?.link && data?.section_cta?.title && (
                    <div ref={buttonRef} className="opacity-0">
                        <Button
                            href={data.section_cta.link}
                            title={data.section_cta.title}
                            darkBtn={true}
                            className=""
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

const RenderRightVariant = ({
    data,
    buttonRef,
    listRef,
}: {
    data: BannerData;
    buttonRef: RefObject<HTMLDivElement | null>;
    listRef: RefObject<HTMLUListElement | null>;
}) => {
    return (
        <div className="relative z-10 flex items-center h-full px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto  h-full pt-3">
                <div className="mx-auto w-full flex h-full gap-5 md:gap-20 items-end md:items-center justify-end">
                    {/* Right Content */}
                    <div className="text-white md:max-w-2xl pb-8 md:pb-0  md:text-left">
                        <WordReveal stagger={0.15} duration={0.6}>
                            {data?.title && (
                                <Typography
                                    variant="h2-l"
                                    className={`text-white mb-3 md:mb-6 ${data?.section_pointers && data.section_pointers?.length > 0
                                            ? "text-left"
                                            : "text-center md:text-left"
                                        }`}
                                    dangerouslySetInnerHTML={{ __html: data.title }}
                                />
                            )}
                        </WordReveal>

                        <LineReveal delay={0.7}>
                            <Typography
                                variant="body-l"
                                className={`${data?.description ? "text-white/90 mb-3 md:mb-6" : ""
                                    } ${data?.section_pointers && data.section_pointers?.length > 0
                                        ? "text-left"
                                        : "text-center md:text-left"
                                    }`}
                                dangerouslySetInnerHTML={{ __html: data?.description || "" }}
                            />
                        </LineReveal>

                        <LineReveal delay={0.7}>
                            {data?.section_pointers && data.section_pointers?.length > 0 && (
                                <ul ref={listRef} className="space-y-3 mb-3 md:mb-8">
                                    {data?.section_pointers?.map((item, index) => (
                                        <li
                                            key={item?.id || index}
                                            className=" !flex items-start gap-3"
                                        >
                                            <div className="list_icon">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="32"
                                                    height="32"
                                                    viewBox="0 0 32 32"
                                                    fill="none"
                                                >
                                                    <path
                                                        d="M16 3C13.4288 3 10.9154 3.76244 8.77759 5.1909C6.63975 6.61935 4.97351 8.64968 3.98957 11.0251C3.00563 13.4006 2.74819 16.0144 3.2498 18.5362C3.75141 21.0579 4.98953 23.3743 6.80762 25.1924C8.6257 27.0105 10.9421 28.2486 13.4638 28.7502C15.9856 29.2518 18.5995 28.9944 20.9749 28.0104C23.3503 27.0265 25.3807 25.3603 26.8091 23.2224C28.2376 21.0846 29 18.5712 29 16C28.9964 12.5533 27.6256 9.24882 25.1884 6.81163C22.7512 4.37445 19.4467 3.00364 16 3ZM21.7075 13.7075L14.7075 20.7075C14.6146 20.8005 14.5043 20.8742 14.3829 20.9246C14.2615 20.9749 14.1314 21.0008 14 21.0008C13.8686 21.0008 13.7385 20.9749 13.6171 20.9246C13.4957 20.8742 13.3854 20.8005 13.2925 20.7075L10.2925 17.7075C10.1049 17.5199 9.99945 17.2654 9.99945 17C9.99945 16.7346 10.1049 16.4801 10.2925 16.2925C10.4801 16.1049 10.7346 15.9994 11 15.9994C11.2654 15.9994 11.5199 16.1049 11.7075 16.2925L14 18.5863L20.2925 12.2925C20.3854 12.1996 20.4957 12.1259 20.6171 12.0756C20.7385 12.0253 20.8686 11.9994 21 11.9994C21.1314 11.9994 21.2615 12.0253 21.3829 12.0756C21.5043 12.1259 21.6146 12.1996 21.7075 12.2925C21.8004 12.3854 21.8741 12.4957 21.9244 12.6171C21.9747 12.7385 22.0006 12.8686 22.0006 13C22.0006 13.1314 21.9747 13.2615 21.9244 13.3829C21.8741 13.5043 21.8004 13.6146 21.7075 13.7075Z"
                                                        fill="#F3EDF8"
                                                    />
                                                </svg>
                                            </div>
                                            <Typography variant="body-l" className="text-white/80">
                                                {item?.text || ""}
                                            </Typography>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </LineReveal>

                        {data?.section_cta?.link && data?.section_cta?.title && (
                            <div
                                ref={buttonRef}
                                className={`opacity-0  !text-center md:!text-left  mt-3 ${data?.section_pointers && data.section_pointers?.length > 0
                                        ? "text-left"
                                        : "text-center md:text-left"
                                    }`}
                            >
                                <Button
                                    href={data.section_cta.link}
                                    title={data.section_cta.title}
                                    darkBtn={true}
                                    className=""
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const Banner: React.FC<BannerProps> = ({ data, mainClassName, centerVariantDesc, roundedEdge }) => {
    const buttonRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const characterRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = React.useState(false);

    // Move all hooks before any early returns
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    useEffect(() => {
        // Only run animations if data exists
        if (!data) return;

        // Animate button
        if (buttonRef.current) {
            gsap.set(buttonRef.current, { opacity: 0, y: 30 });
            gsap.to(buttonRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                delay: 0.8,
                ease: "power1.inOut",
            });
        }

        // Animate list items
        if (listRef.current && data.section_pointers) {
            const items = listRef.current.querySelectorAll(".list-item");
            gsap.set(items, { opacity: 0, x: -20 });
            gsap.to(items, {
                opacity: 1,
                x: 0,
                duration: 0.5,
                stagger: 0.1,
                delay: 0.9,
                ease: "power2.out",
            });
        }

        // Animate character
        if (characterRef.current) {
            gsap.set(characterRef.current, { opacity: 0, scale: 0.9 });
            gsap.to(characterRef.current, {
                opacity: 1,
                scale: 1,
                duration: 0.8,
                delay: 0.4,
                ease: "power2.out",
            });
        }
    }, [data]);

    // Early return AFTER all hooks - don't render anything if no data
    if (!data) {
        return null;
    }

    // Safe media selection with fallbacks
    const backgroundMedia = isMobile
        ? data?.section_media_mobile || data?.section_media_desktop
        : data?.section_media_desktop || data?.section_media_mobile;

    return (
        <FadeInReveal delay={0.15}>
            <div
                className={clsx(
                    `relative w-full h-[calc(100vh-140px)] md:h-[calc(100vh-180px)] overflow-hidden md:rounded-[24px]`,
                    mainClassName, roundedEdge ? 'rounded-3xl' : ''
                )}
            >
                {/* Background Media */}
                {data?.background_type === "video" && backgroundMedia?.url ? (
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    >
                        <source
                            src={backgroundMedia.url}
                            type={backgroundMedia?.mime || "video/mp4"}
                        />
                        Your browser does not support the video tag.
                    </video>
                ) : (
                    <Image
                        height={400}
                        width={300}
                        src={backgroundMedia?.url || "DefaultImage.png"}
                        alt={backgroundMedia?.alternativeText || ""}
                        className="absolute inset-0 w-full h-full object-cover"
                        priority
                    />
                )}

                {/* Overlay for better text readability */}
                <div className="lg:hidden absolute inset-0 bg-[linear-gradient(180deg,rgba(19,0,30,0)_15.21%,rgba(19,0,30,0.4)_37.02%)]" />


                {/* Render content based on variant */}
                {data?.variant === "center" ? (
                    <RenderCenterVariant data={data} buttonRef={buttonRef} centerVariantDesc={centerVariantDesc} />
                ) : (
                    <RenderRightVariant
                        data={data}
                        buttonRef={buttonRef}
                        listRef={listRef}
                    />
                )}
            </div>
        </FadeInReveal>
    );
};

export default Banner;
