'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Image from 'next/image';

// Single comprehensive interface
interface BannerData {
    id: number;
    title: string;
    description: string;
    variant: string;
    background_type: string;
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
    list_data?: Array<{
        id: number;
        text: string;
    }>;
    list_icon?: {
        url: string;
        alternativeText: string | null;
        mime: string;
    };
    section_character_desktop?: {
        url: string;
        alternativeText: string | null;
        mime: string;
    };
    section_character_mobile?: {
        url: string;
        alternativeText: string | null;
        mime: string;
    };
}

interface BannerProps {
    data: BannerData;
    className?: string
    mainClassName?:string
}

import Typography from '@/app/components/typography';
import { FadeInReveal, LineReveal, WordReveal } from './ScrollReveal';
import Button from "./ui/buttonAnimation";
import clsx from 'clsx';

const Banner: React.FC<BannerProps> = ({ data, className, mainClassName }) => {
    const buttonRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const characterRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = React.useState(false);

    const isAbsoluteUrl = (url: string): boolean => {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    };

    // Helper function to clean relative URLs
    const cleanImageUrl = (url: string): string => {
        // Remove leading ./ if present
        if (url.startsWith('./')) {
            return url.substring(2);
        }
        // If it starts with /, it's already root-relative
        if (url.startsWith('/')) {
            return url;
        }
        // Otherwise, add leading slash
        return `/${url}`;
    };

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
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
        if (listRef.current && data.list_data) {
            const items = listRef.current.querySelectorAll('.list-item');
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

    const backgroundMedia = isMobile ? data.section_media_mobile : data.section_media_desktop;
    const characterMedia = isMobile ? data.section_character_mobile : data.section_character_desktop;

    // Center Variant
    const renderCenterVariant = () => (
        <div className={`relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8 ${className}`}>
            <div className="text-center max-w-4xl mx-auto w-full flex flex-col items-center justify-center">
                <WordReveal stagger={0.05} duration={0.6}>
                    <Typography
                        variant="h1"
                        className="text-white mb-4"
                        dangerouslySetInnerHTML={{ __html: data.title }}
                    />
                </WordReveal>

                <LineReveal delay={0.7}>
                    <Typography
                        variant="body-l"
                        className="text-white/90 mb-8 max-w-3xl mx-auto"
                        dangerouslySetInnerHTML={{ __html: data.description }}
                    />
                </LineReveal>

                {data?.section_cta?.title && (
                    <div ref={buttonRef} className='opacity-0'>
                        <Button
                            href={data.section_cta.link}
                            title={data.section_cta.title}
                            darkBtn={true}
                            className=''
                        />
                    </div>
                )}
            </div>
        </div>
    );

    // Right Variant (Content right, Character left)
    const renderRightVariant = () => (
        <div className={`relative z-10 flex items-center h-full px-4 sm:px-6 lg:px-8 ${className}`}>
            <div className="container mx-auto  h-full pt-3">
                <div className="mx-auto w-full flex h-full gap-5 md:gap-20 items-end md:items-center justify-center">
                    {/* left Character Image */}
                    {characterMedia && (
                        <div ref={characterRef} className="absolute md:relative opacity-0 h-full">
                            {isAbsoluteUrl(characterMedia.url) ? (
                                <Image
                                    src={characterMedia.url}
                                    alt={characterMedia.alternativeText || ''}
                                    width={500}
                                    height={500}
                                    className="w-full h-full max-w-md mx-auto lg:max-w-full"
                                />
                            ) : (
                                <img
                                    src={cleanImageUrl(characterMedia.url)}
                                    alt={characterMedia.alternativeText || ''}
                                    className="w-full h-full max-w-md mx-auto lg:max-w-full"
                                />
                            )}
                        </div>
                    )}
                    {/* Right Content */}
                    <div className="text-white max-w-xl pb-6 md:pb-0">
                        <WordReveal stagger={0.15} duration={0.6}>
                            {data.title && (
                                <Typography
                                    variant="h2-l"
                                    className="text-white mb-3 md:mb-6"
                                    dangerouslySetInnerHTML={{ __html: data.title }}
                                />
                            )}
                        </WordReveal>

                        <LineReveal delay={0.7}>
                            <Typography
                                variant="body-l"
                                className={data?.description ? "text-white/90 mb-3 md:mb-6" : ""}
                                dangerouslySetInnerHTML={{ __html: data.description }}
                            />
                        </LineReveal>
                        <LineReveal delay={0.7}>
                            {data.list_data && data.list_data.length > 0 && (
                                <ul ref={listRef} className="space-y-3 mb-3 md:mb-8">
                                    {data.list_data.map((item) => (
                                        <li key={item.id} className=" !flex items-start gap-3">
                                            {data.list_icon && (
                                                <img
                                                    src={data.list_icon.url}
                                                    alt={data.list_icon.alternativeText || ''}
                                                    className="w-5 h-5 mt-0.5 flex-shrink-0"
                                                />
                                            )}
                                            <Typography variant='body-l' className="text-white/80">{item.text}</Typography>

                                        </li>
                                    ))}
                                </ul>
                            )}
                        </LineReveal>
                        {data?.section_cta?.title && (
                            <div ref={buttonRef} className='opacity-0 text-center'>
                                <Button
                                    href={data.section_cta.link}
                                    title={data.section_cta.title}
                                    darkBtn={true}
                                    className=''
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <FadeInReveal delay={0.15}>
            <div className={clsx(`relative w-full h-[calc(100vh-135px)] md:h-[calc(100vh-150px)] overflow-hidden rounded-[24px]`, mainClassName)}>
                {/* Background Media */}
                {data.background_type === 'video' ? (
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute top-0 left-0 w-full h-full object-cover"
                    >
                        <source src={backgroundMedia.url} type={backgroundMedia.mime} />
                        Your browser does not support the video tag.
                    </video>
                ) : (
                    isAbsoluteUrl(backgroundMedia.url) ? (
                        <Image
                            height={400}
                            width={300}
                            src={backgroundMedia.url}
                            alt={backgroundMedia.alternativeText || ''}
                            className="absolute inset-0 w-full h-full object-cover"
                            priority
                        />
                    ) : (
                        <img
                            src={cleanImageUrl(backgroundMedia.url)}
                            alt={backgroundMedia.alternativeText || ''}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    )
                )}

                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#13001E]/50 to-[#13001E]/30" />

                {/* Render content based on variant */}
                {data.variant === 'center' ? renderCenterVariant() : renderRightVariant()}
            </div>
        </FadeInReveal>
    );
};

export default Banner;