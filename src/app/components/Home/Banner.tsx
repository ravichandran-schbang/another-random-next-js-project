"use client";

import React from 'react';
import Typography from '@/app/components/typography';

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
    const handleButtonClick = () => {
        // Handle navigation internally
        if (buttonLink) {
            window.location.href = buttonLink;
        }
    };

    // Full title HTML
    const titleHTML = `${title}`;

    return (
        <div className="relative w-full h-screen overflow-hidden rounded-[24px]">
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
                <div className="text-center max-w-4xl mx-auto">
                    {/* Main Title */}
                    <Typography variant="h1" className="text-white mb-4" dangerouslySetInnerHTML={{ __html: titleHTML }} />

                    {/* Description */}
                    <Typography variant="body-l" className="text-white/90 mb-8 max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: description }} />

                    {/* <p
                        className="text-body-l  text-white/90 mb-8 max-w-3xl mx-auto"
                        dangerouslySetInnerHTML={{ __html: description }}
                    /> */}

                    {/* CTA Button */}
                    <button
                        onClick={handleButtonClick}
                        className=" cursor-pointer relative inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[var(--color-violet-40)] text-white/80 w-[25%] rounded-full  text-button-m uppercase  overflow-hidden z-[1] transition-all duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:text-[var(--color-violet-40)] group"
                    >
                        <span className="white-dot-animation "></span>
                        <span dangerouslySetInnerHTML={{ __html: buttonText }} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoBanner;