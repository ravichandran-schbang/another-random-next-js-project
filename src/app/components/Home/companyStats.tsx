"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

interface companyStats {
    id: number;
    section_cards: Array<{
        id: number;
        title: string;
        description: string;
    }>
}

interface statsProps {
    data: companyStats;
}

// Helper function to extract numeric value from title string
const extractNumericValue = (title: string): number => {
    const numericOnly = title.replace(/[^\d]/g, '');
    return parseInt(numericOnly, 10) || 0;
};

// Helper function to parse prefix and suffix from title string
const parseValueParts = (title: string) => {
    const prefixMatch = title.match(/^[^\d]*/);
    const suffixMatch = title.match(/[^\d]*$/);

    return {
        prefix: prefixMatch ? prefixMatch[0] : '',
        suffix: suffixMatch ? suffixMatch[0] : '',
        numericValue: extractNumericValue(title)
    };
};

const CompanyStats: React.FC<statsProps> = ({ data }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [animatedValues, setAnimatedValues] = useState<number[]>([]);
    const sectionRef = useRef<HTMLDivElement>(null);
    const animationFrameIds = useRef<number[]>([]);

    const stats = useMemo(() => {
        if (!data?.section_cards) return [];

        return data.section_cards.map(card => {
            const { prefix, suffix, numericValue } = parseValueParts(card.title);

            return {
                id: card.id,
                displayValue: card.title,
                numericValue: numericValue,
                label: card.description,
                prefix: prefix,
                suffix: suffix,
            };
        });
    }, [data]);

    useEffect(() => {
        setAnimatedValues(new Array(stats.length).fill(0));
        animationFrameIds.current = new Array(stats.length).fill(0);
    }, [stats.length]);

    const animateNumber = useCallback((targetValue: number, index: number) => {
        const duration = 2000;
        const startTime = Date.now();
        const startValue = 0;

        if (animationFrameIds.current[index]) {
            cancelAnimationFrame(animationFrameIds.current[index]);
        }

        const updateValue = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOut);

            setAnimatedValues(prev => {
                const newValues = [...prev];
                newValues[index] = currentValue;
                return newValues;
            });

            if (progress < 1) {
                animationFrameIds.current[index] = requestAnimationFrame(updateValue);
            } else {
                animationFrameIds.current[index] = 0;
            }
        };

        animationFrameIds.current[index] = requestAnimationFrame(updateValue);
    }, []);

    // Intersection Observer to trigger animation when in viewport
    useEffect(() => {
        const currentElement = sectionRef.current;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.3,
            }
        );

        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [isVisible]);

    // Animate numbers when component becomes visible
    useEffect(() => {
        if (isVisible && stats.length > 0) {
            stats.forEach((stat, index) => {
                animateNumber(stat.numericValue, index);
            });
        }

        return () => {
            animationFrameIds.current.forEach(id => {
                if (id) cancelAnimationFrame(id);
            });
            animationFrameIds.current = new Array(stats.length).fill(0);
        };
    }, [isVisible, stats, animateNumber]);

    // Return null or loading state if no data
    if (!data || !data.section_cards || data.section_cards.length === 0) {
        return (
            <section className="w-full">
                <div className="text-center text-gray-500">No stats available</div>
            </section>
        );
    }

    return (
        <section ref={sectionRef} className="w-full">
            <div className={`grid gap-8 lg:gap-20 xl:gap-10 ${stats.length === 1 ? 'grid-cols-1' :
                stats.length === 2 ? 'grid-cols-2' :
                    stats.length === 3 ? 'grid-cols-1 md:grid-cols-3' :
                        'grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4'
                }`}>
                {stats.map((stat, index) => (
                    <div
                        key={stat.id}
                        className="text-left space-y-2"
                    >
                        <div className="text-stat-number text-[var(--color-violet-40)] mb-2">
                            {stat.prefix}{animatedValues[index] || 0}{stat.suffix}
                        </div>
                        <div className="text-[var(--color-grey-60)] text-stat-label xl:w-[63%]">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CompanyStats;