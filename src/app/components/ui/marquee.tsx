// components/Marquee.tsx
import React from 'react';
import Typography from '@/app/components/typography';
import { FadeInReveal } from "../ScrollReveal";

interface MarqueeProps {
    text: string;
    className?: string;
}

const Marquee: React.FC<MarqueeProps> = ({ text, className = '' }) => {
    return (
        <div className={`bg-violet-80 text-white overflow-hidden ${className}`}>
            <FadeInReveal>
                <div className="animate-marquee whitespace-nowrap py-2">
                    <Typography variant="body-s" className="inline-block px-4 text-white">
                        {text}
                    </Typography>
                    {/* Duplicate for seamless loop */}
                    <Typography variant="body-s" className="inline-block px-4 text-white">
                        {text}
                    </Typography>
                </div>
            </FadeInReveal>

        </div>
    );
};

export default Marquee;