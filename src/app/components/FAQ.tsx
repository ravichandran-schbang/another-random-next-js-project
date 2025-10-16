"use client"

import React, { useEffect, useRef, useState } from 'react';
import Typography from './typography';
import { FadeInReveal } from './ScrollReveal';

interface FAQData {
    id: number;
    title: string;
    section_accordions?: Array<{
        id: number;
        title: string;
        description: string;
    }>;
}

interface FAQProps {
    data: FAQData;
}

const FAQ: React.FC<FAQProps> = ({ data }) => {
    const faqs = data.section_accordions || [];
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        // Open first accordion by default
        if (contentRefs.current[0]) {
            contentRefs.current[0].style.maxHeight = contentRefs.current[0].scrollHeight + 'px';
        }
    }, []);

    const toggleAccordion = (index: number): void => {
        if (openIndex === index) {
            setOpenIndex(null);
            if (contentRefs.current[index]) {
                contentRefs.current[index]!.style.maxHeight = '0';
            }
            return;
        }

        // Close previously open item
        if (openIndex !== null && contentRefs.current[openIndex]) {
            contentRefs.current[openIndex]!.style.maxHeight = '0';
        }

        // Open new item
        setOpenIndex(index);
        if (contentRefs.current[index]) {
            contentRefs.current[index]!.style.maxHeight = contentRefs.current[index]!.scrollHeight + 'px';
        }
    };

    return (
        <>
            <FadeInReveal once={true}>
                <div className="accordion-grid">
                    {/* Left Column */}
                    <div className="accordion-container w-full">
                        {faqs.filter((_, index) => index % 2 === 0).map((faq, idx) => {
                            const actualIndex = idx * 2;
                            return (
                                <div key={faq.id} className={`
                                    accordion flex flex-col justify-between border-b border-[var(--color-violet-10)] items-start cursor-pointer select-none transition-all overflow-hidden 
                                    ${openIndex === actualIndex ? 'open' : ''}
                                `}>
                                    <div
                                        className={`accordion-header w-full flex justify-between items-center gap-2 transition-all 
                                            ${openIndex === actualIndex ? 'open py-2' : 'py-4'}`}
                                        onClick={() => toggleAccordion(actualIndex)}
                                    >
                                        <div className="accordion-title flex items-center gap-5">
                                            <Typography variant='stat-label'>
                                                {faq.title}
                                            </Typography>
                                        </div>
                                        <div className={`accordion-icon ${openIndex === actualIndex ? 'open' : ''}`}>
                                            <span className="plus-minus-icon"></span>
                                        </div>
                                    </div>

                                    <div
                                        ref={(el) => {
                                            contentRefs.current[actualIndex] = el;
                                        }}
                                        className={`accordion-content ${openIndex === actualIndex ? 'open mt-2 mb-4 pr-5' : 'my-0'}`}
                                    >
                                        <div className="flex flex-col gap-4">
                                            <Typography variant='body-s' dangerouslySetInnerHTML={{ __html: faq.description }}></Typography>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Right Column */}
                    <div className="accordion-container w-full">
                        {faqs.filter((_, index) => index % 2 === 1).map((faq, idx) => {
                            const actualIndex = idx * 2 + 1;
                            return (
                                <div key={faq.id} className={`
                                    accordion  flex flex-col justify-between border-b border-[var(--color-violet-10)] items-start cursor-pointer select-none transition-colors overflow-hidden 
                                    ${openIndex === actualIndex ? 'open' : ''}
                                `}>
                                    <div
                                        className={`accordion-header w-full flex justify-between items-center gap-2 transition-all 
                                            ${openIndex === actualIndex ? 'open py-2' : 'py-4'}`}
                                        onClick={() => toggleAccordion(actualIndex)}
                                    >
                                        <div className="accordion-title flex items-center gap-5">
                                            <Typography variant='stat-label'>
                                                {faq.title}
                                            </Typography>
                                        </div>
                                        <div className={`accordion-icon ${openIndex === actualIndex ? 'open' : ''}`}>
                                            <span className="plus-minus-icon"></span>
                                        </div>
                                    </div>

                                    <div
                                        ref={(el) => {
                                            contentRefs.current[actualIndex] = el;
                                        }}
                                        className={`accordion-content ${openIndex === actualIndex ? 'open mt-2 mb-4 pr-5' : 'my-0'}`}
                                    >
                                        <div className="flex flex-col gap-4">
                                            <Typography variant='body-m' dangerouslySetInnerHTML={{ __html: faq?.description }}></Typography>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </FadeInReveal>

            <style jsx>{`
                .accordion-container {
                    width: 100%;
                    height: auto;
                    display: flex;
                    flex-direction: column;
                }

                .accordion-content {
                    max-height: 0;
                    overflow: hidden;
                    opacity: 0;
                    transition: max-height 0.5s ease, opacity 0.3s linear, margin-top 0.2s ease, margin-bottom 0.2s ease;
                }
                
                .accordion-content.open {
                    opacity: 1;
                    transition: max-height 0.5s ease, opacity 0.3s linear, margin-top 0.2s ease, margin-bottom 0.2s ease;
                }
                
                .accordion-icon {
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: transform 0.3s ease;
                    flex-shrink: 0;
                }
                
                .plus-minus-icon {
                    position: relative;
                    width: 16px;
                    height: 16px;
                    display: block;
                }
                
                .plus-minus-icon::before,
                .plus-minus-icon::after {
                    content: '';
                    position: absolute;
                    background-color: var(--color-violet-60, #7c3aed);
                    transition: all 0.3s ease;
                    border-radius: 1px;
                }
                
                /* Horizontal line (always visible) */
                .plus-minus-icon::before {
                    top: 50%;
                    left: 0;
                    width: 16px;
                    height: 2px;
                    transform: translateY(-50%);
                }
                
                /* Vertical line (hidden when open) */
                .plus-minus-icon::after {
                    left: 50%;
                    top: 0;
                    width: 2px;
                    height: 16px;
                    transform: translateX(-50%) scaleY(1);
                    transform-origin: center;
                }
                
                /* When accordion is open, hide vertical line */
                .accordion-icon.open .plus-minus-icon::after {
                    transform: translateX(-50%) scaleY(0);
                }
                
                /* Optional: Rotate the entire icon for more dynamic effect */
                .accordion-icon.open {
                    transform: rotate(180deg);
                }

                @media (min-width: 768px) {
                    .accordion-grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 50px;
                    }
                }
            `}</style>
        </>
    );
};

export default FAQ;