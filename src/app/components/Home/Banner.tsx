"use client";

import React, { useEffect, useRef } from 'react';
import Typography from '@/app/components/typography';
import { FadeInReveal, LineReveal, WordReveal } from '../ScrollReveal';
import { gsap } from 'gsap';
import Button from "../ui/buttonAnimation"

interface VideoBannerProps {
    videoSrc?: string;
    title?: string;
    description?: string;
    buttonText?: string;
    buttonLink?: string;
}

const VideoBanner: React.FC<VideoBannerProps> = ({
    videoSrc = './video/hero-video.mp4',
    title = 'Built for <i>retailers</i> Trusted for <i>generations</i>',
    description = "We've been serving independent retailers for almost five decades with reliable prices, trusted partnerships and the scale of a wholesale leader.",
    buttonText = 'JOIN DHAMECHA',
    buttonLink = '/join'
}) => {
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (buttonRef.current) {
            // Set initial state - button invisible and scaled down
            gsap.set(buttonRef.current, {
                opacity: 0,
                y: 30
            });

            // Animate button on load with a delay to sync with other animations
            gsap.to(buttonRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                delay: 0.8,
                ease: "power1.inOut",
            });
        }
    }, []);

    const handleButtonClick = () => {
        // Handle navigation internally
        if (buttonLink) {
            window.location.href = buttonLink;
        }
    };

    // Full title HTML
    const titleHTML = `${title}`;

    return (
        <FadeInReveal delay={0.15}>
            <div className="relative w-full h-[600px] overflow-hidden rounded-[24px]">
                {/* Background Video */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute top-0 left-0 w-full h-full object-cover"
                >
                    <source src={videoSrc} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Content Container */}
                <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-4xl mx-auto w-full flex flex-col items-center justify-center">
                        <WordReveal stagger={0.05} duration={0.6}>
                            {/* Main Title */}
                            <Typography variant="h1" className="text-white mb-4" dangerouslySetInnerHTML={{ __html: titleHTML }} />
                        </WordReveal>

                        <LineReveal delay={0.7}>
                            {/* Description */}
                            <Typography variant="body-l" className="text-white/90 mb-8 max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: description }} />
                        </LineReveal>

                        {/* CTA Button with GSAP Animation */}
                        <Button href={buttonLink} title={buttonText} darkBtn={true} className=''></Button>
                        {/* <button
                            ref={buttonRef}
                            onClick={handleButtonClick}
                            className="cursor-pointer opacity-0 relative flex items-center justify-center gap-2.5 px-6 py-4 bg-[var(--color-violet-40)] text-white/80 w-[25%] rounded-full text-button-m uppercase overflow-hidden z-[1] transition-all duration-[400ms] ease-in-out-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:text-[var(--color-violet-40)] group"
                        >
                            <span className="white-dot-animation"></span>
                            <span dangerouslySetInnerHTML={{ __html: buttonText }} />
                        </button> */}
                    </div>
                </div>
            </div>
        </FadeInReveal>
    );
};

export default VideoBanner;