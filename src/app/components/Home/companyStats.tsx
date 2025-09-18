"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';

const CompanyStats = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [animatedValues, setAnimatedValues] = useState([0, 0, 0, 0]);
    const sectionRef = useRef<HTMLDivElement>(null);
    const animationFrameIds = useRef<number[]>([]);

    // Memoize stats to prevent recreating on every render
    const stats = useMemo(() => [
        {
            value: "~50",
            numericValue: 50,
            label: "Years In Wholesale",
            prefix: "~",
            suffix: "",
        },
        {
            value: "18K+",
            numericValue: 18,
            label: "Active Retailer Customers",
            prefix: "",
            suffix: "K+",
        },
        {
            value: "15K+",
            numericValue: 15,
            label: "Products Across Categories",
            prefix: "",
            suffix: "K+",
        },
        {
            value: "13",
            numericValue: 13,
            label: "Wholesale Depots Across the UK",
            prefix: "",
            suffix: "",
        },
    ], []);

    // Animation function wrapped in useCallback
    const animateNumber = useCallback((targetValue: number, index: number) => {
        const duration = 2000; // 2 seconds
        const startTime = Date.now();
        const startValue = 0;

        // Cancel any existing animation for this index
        if (animationFrameIds.current[index]) {
            cancelAnimationFrame(animationFrameIds.current[index]);
        }

        const updateValue = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (ease-out)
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
                // Clear the reference when animation completes
                animationFrameIds.current[index] = 0;
            }
        };

        animationFrameIds.current[index] = requestAnimationFrame(updateValue);
    }, []);

    // Intersection Observer to trigger animation when in viewport
    useEffect(() => {
        // Store the current ref value in a variable
        const currentElement = sectionRef.current;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isVisible) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.3, // Trigger when 30% of the component is visible
            }
        );

        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            // Use the stored variable in the cleanup function
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [isVisible]);

    // Animate numbers when component becomes visible
    useEffect(() => {
        if (isVisible) {
            stats.forEach((stat, index) => {
                animateNumber(stat.numericValue, index);
            });
        }

        // Cleanup function to cancel all animations
        return () => {
            animationFrameIds.current.forEach(id => {
                if (id) cancelAnimationFrame(id);
            });
            animationFrameIds.current = [];
        };
    }, [isVisible, stats, animateNumber]);

    return (
        <section ref={sectionRef} className="w-full">
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-20">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="text-left space-y-2"
                    >
                        <div className="text-stat-number text-[var(--color-violet-40)] mb-2">
                            {stat.prefix}{animatedValues[index]}{stat.suffix}
                        </div>
                        <div className="text-[var(--color-grey-60)] text-stat-label md:w-[85%]">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CompanyStats;