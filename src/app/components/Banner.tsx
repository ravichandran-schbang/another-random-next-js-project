"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Image from "next/image";
import clsx from "clsx";

// Import types
import type {
    BannerProps,
    CenterVariantProps,
    RightVariantProps,
    MediaFile,
} from "@/types/Banner.type";

// Import components
import Typography from "@/app/components/typography";
import { LineReveal, WordReveal } from "./ScrollReveal";
import Button from "./ui/buttonAnimation";

const DEFAULT_IMAGE = "/images/DefaultImage.png";

const RenderCenterVariant: React.FC<CenterVariantProps> = ({
    data,
    buttonRef,
    heroBanner,
    centerVariantDesc,
}) => {
    return (
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-10 sm:px-10 lg:px-8">
            <div className="text-center max-w-4xl mx-auto w-full flex flex-col items-center justify-center">
                {data?.section_logo?.url && (
                    <Image
                        width={200}
                        height={80}
                        alt="Section Logo"
                        src={data?.section_logo?.url || DEFAULT_IMAGE}
                        className="w-auto h-[52px] mb-3"
                    />
                )}

                {data?.sub_title && (
                    <WordReveal stagger={0.05} duration={0.6} start="top bottom" >
                        <Typography
                            variant="h2-s"
                            className="text-white mb-4 tracking-[1.96px]"
                            dangerouslySetInnerHTML={{ __html: data?.sub_title || "" }}
                        />
                    </WordReveal>
                )}

                <WordReveal stagger={0.05} duration={0.6} start="top bottom">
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

const RenderRightVariant: React.FC<RightVariantProps> = ({
    data,
    buttonRef,
    listRef,
}) => {
    const hasPointers = data?.section_pointers && data.section_pointers.length > 0;
    const alignmentClass = hasPointers ? "text-left" : "text-center lg:text-left";

    return (
        <div className="relative z-10 flex items-center h-full px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto h-full pt-3">
                <div className="mx-auto w-full flex h-full gap-5 lg:gap-20 items-end lg:items-center justify-center lg:justify-end lg:pr-10">
                    <div className="text-white text-center  lg:max-w-2xl pb-8 lg:pb-0 lg:text-left">
                        <WordReveal stagger={0.15} duration={0.6}>
                            {data?.title && (
                                <Typography
                                    variant="h2-l"
                                    className={clsx("text-white  mb-3 lg:mb-6 w-full", alignmentClass)}
                                    dangerouslySetInnerHTML={{ __html: data.title }}
                                />
                            )}
                        </WordReveal>

                        <LineReveal delay={0.7}>
                            <Typography
                                variant="body-l"
                                className={clsx(
                                    data?.description && "text-white/90 mb-3 lg:mb-6",
                                    alignmentClass
                                )}
                                dangerouslySetInnerHTML={{ __html: data?.description || "" }}
                            />
                        </LineReveal>

                        {hasPointers && (
                            <LineReveal delay={0.7}>
                                <ul ref={listRef} className="space-y-3 mb-3 lg:mb-8">
                                    {data?.section_pointers?.map((item, index) => (
                                        <li
                                            key={item?.id || index}
                                            className=" !flex items-start gap-3"
                                        >
                                            <div className="list_icon ">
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
                                            <Typography variant="body-l" className="text-white/80 text-left">
                                                {item?.text || ""}
                                            </Typography>
                                        </li>
                                    ))}
                                </ul>
                            </LineReveal>
                        )}

                        {data?.section_cta?.link && data?.section_cta?.title && (
                            <div
                                ref={buttonRef}
                                className={clsx("opacity-0 !text-center lg:!text-left mt-3", alignmentClass)}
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


const selectBackgroundMedia = (
    isMobile: boolean,
    mobileMedia: MediaFile,
    desktopMedia: MediaFile
): MediaFile => {
    return isMobile
        ? mobileMedia || desktopMedia
        : desktopMedia || mobileMedia;
};


const Banner: React.FC<BannerProps> = ({
    data,
    mainClassName,
    centerVariantDesc,
    roundedEdge,
    heroBanner,
}) => {
    const buttonRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const characterRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);
    const [isMediaLoaded, setIsMediaLoaded] = useState(false);
    const [hasMediaError, setHasMediaError] = useState(false);

    // Mobile detection
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Reset loading states when media source changes
    useEffect(() => {
        setIsMediaLoaded(false);
        setHasMediaError(false);
    }, [data?.section_media_desktop, data?.section_media_mobile, isMobile]);

    // GSAP Animations
    useEffect(() => {
        if (!data) return;

        const ctx = gsap.context(() => {
            // Animate button
            if (buttonRef.current) {
                gsap.fromTo(
                    buttonRef.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.6, delay: 0.8, ease: "power1.inOut" }
                );
            }

            // Animate list items
            if (listRef.current && data.section_pointers) {
                const items = listRef.current.querySelectorAll(".list-item");
                gsap.fromTo(
                    items,
                    { opacity: 0, x: -20 },
                    { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, delay: 0.9, ease: "power2.out" }
                );
            }

            // Animate character
            if (characterRef.current) {
                gsap.fromTo(
                    characterRef.current,
                    { opacity: 0, scale: 0.9 },
                    { opacity: 1, scale: 1, duration: 0.8, delay: 0.4, ease: "power2.out" }
                );
            }
        });

        return () => ctx.revert();
    }, [data]);

    // Early return if no data
    if (!data) {
        return null;
    }

    // Select appropriate background media
    const backgroundMedia = selectBackgroundMedia(
        isMobile,
        data.section_media_mobile,
        data.section_media_desktop
    );

    const isVideoBackground = data.background_type === "video";
    const hasValidMediaUrl = backgroundMedia?.url && backgroundMedia.url.trim() !== "";
    const shouldShowFallback = !hasValidMediaUrl || hasMediaError || !isMediaLoaded;

    const handleImageLoad = () => {
        setIsMediaLoaded(true);
        setHasMediaError(false);
    };

    const handleImageError = () => {
        setHasMediaError(true);
        setIsMediaLoaded(true);
    };

    const handleVideoLoad = () => {
        setIsMediaLoaded(true);
        setHasMediaError(false);
    };

    const handleVideoError = () => {
        setHasMediaError(true);
        setIsMediaLoaded(true);
    };

    return (
        <div
            className={clsx(
                "relative w-full h-[calc(100vh-40px)] md:h-[calc(100vh-140px)] lg:h-[calc(100vh-160px)] overflow-hidden",
                roundedEdge ? "lg:rounded-3xl" : "",
                mainClassName, heroBanner ? 'md:rounded-3xl' : ''
            )}
        >
            {/* Fallback/Placeholder Image - shown while loading or on error */}
            <Image
                height={400}
                width={300}
                src={DEFAULT_IMAGE}
                alt="Banner background placeholder"
                className={clsx(
                    "absolute inset-0 w-full h-full object-fill object-top transition-opacity duration-300",
                    shouldShowFallback ? "opacity-100" : "opacity-0"
                )}
                priority
            />

            {/* Background Media */}
            {isVideoBackground && hasValidMediaUrl ? (
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedData={handleVideoLoad}
                    onError={handleVideoError}
                    className={clsx(
                        "absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-300",
                        isMediaLoaded && !hasMediaError ? "opacity-100" : "opacity-0"
                    )}
                >
                    <source
                        src={backgroundMedia.url}
                        type={backgroundMedia?.mime || "video/mp4"}
                    />
                    Your browser does not support the video tag.
                </video>
            ) : hasValidMediaUrl ? (
                <Image
                    height={400}
                    width={300}
                    src={backgroundMedia.url}
                    alt={backgroundMedia?.alternativeText || "Banner background"}
                    className={clsx(
                        "absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300",
                        isMediaLoaded && !hasMediaError ? "opacity-100" : "opacity-0"
                    )}
                    priority
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                />
            ) : null}

            {/* Overlay for mobile readability */}
            <div className={clsx("lg:hidden absolute inset-0 bg-[linear-gradient(180deg,rgba(19,0,30,0)_15.21%,rgba(19,0,30,0.4)_37.02%)]", heroBanner ? 'md:rounded-3xl' : '')} />

            {/* Render variant-specific content */}
            {data.variant === "center" ? (
                <RenderCenterVariant
                    data={data}
                    buttonRef={buttonRef}
                    heroBanner={heroBanner}
                    centerVariantDesc={centerVariantDesc}
                />
            ) : (
                <RenderRightVariant
                    data={data}
                    buttonRef={buttonRef}
                    listRef={listRef}
                />
            )}
        </div>
    );
};

export default Banner;