"use client";

import React, { useState, useEffect, useRef, use } from 'react';

const CompanyStats = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [animatedValues, setAnimatedValues] = useState([0, 0, 0, 0]);
    const sectionRef = useRef<HTMLDivElement>(null);

    const stats = [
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
    ];

    // Intersection Observer to trigger animation when in viewport
    useEffect(() => {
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

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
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
    }, [isVisible]);

    const animateNumber = (targetValue: number, index: number) => {
        const duration = 2000; // 2 seconds
        const startTime = Date.now();
        const startValue = 0;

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
                requestAnimationFrame(updateValue);
            }
        };

        requestAnimationFrame(updateValue);
    };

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