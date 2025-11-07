// components/Marquee.tsx
import React from 'react';
import Typography from '@/app/components/typography';

interface MarqueeItem {
    text: string | null;
}

interface MarqueeProps {
    text: MarqueeItem[];
    className?: string;
}

const Marquee: React.FC<MarqueeProps> = ({ text, className = '' }) => {
    // Create exactly 2 sets for seamless loop
    const duplicatedItems = [...text, ...text];

    return (
        <div className={`bg-violet-80 text-white overflow-hidden relative ${className}`}>
            <div className="flex">
                {/* First marquee track */}
                <div className="animate-marquee-smooth whitespace-nowrap py-2 flex items-center flex-shrink-0">
                    {duplicatedItems.map((item, index) => (
                        <div key={`first-${index}`} className="marquee-item gap-3 flex-none items-center flex">
                            <Typography variant="body-s" className="inline-block px-4 text-white whitespace-nowrap">
                                {item.text}
                            </Typography>
                            <svg xmlns="http://www.w3.org/2000/svg" width="6" height="7" viewBox="0 0 6 7" fill="none">
                                <circle cx="3" cy="3.5" r="3" fill="#6D52AD" />
                            </svg>
                        </div>
                    ))}
                </div>

                {/* Second marquee track for seamless loop */}
                <div className="animate-marquee-smooth whitespace-nowrap py-2 flex items-center flex-shrink-0">
                    {duplicatedItems.map((item, index) => (
                        <div key={`second-${index}`} className="marquee-item gap-3 flex-none items-center flex">
                            <Typography variant="body-s" className="inline-block px-4 text-white whitespace-nowrap">
                                {item.text}
                            </Typography>
                            <svg xmlns="http://www.w3.org/2000/svg" width="6" height="7" viewBox="0 0 6 7" fill="none">
                                <circle cx="3" cy="3.5" r="3" fill="var(--color-violet-40)" />
                            </svg>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Marquee;