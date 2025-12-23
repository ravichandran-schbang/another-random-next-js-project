"use client"

import React, { useEffect, useRef, useState } from 'react';
import Typography from './typography';

interface FAQItem {
    id: number;
    title: string;
    description: string;
    category?: string;
}

interface FAQData {
    id: number;
    title: string;
    section_accordions?: FAQItem[];
}

interface FAQProps {
    data: FAQData;
}

const FAQ: React.FC<FAQProps> = ({ data }) => {
    const faqs = data.section_accordions || [];
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const hasCategories = faqs.some(faq => faq.category);

    const categories = hasCategories
        ? ['All', ...Array.from(new Set(faqs.map(faq => faq.category).filter((cat): cat is string => Boolean(cat))))]
        : [];

    const filteredFaqs = selectedCategory === 'All'
        ? faqs
        : faqs.filter(faq => faq.category === selectedCategory);

    useEffect(() => {
        setOpenIndex(0);
    }, [selectedCategory]);

    useEffect(() => {
        if (filteredFaqs.length > 0 && contentRefs.current[0]) {
            contentRefs.current[0].style.maxHeight = contentRefs.current[0].scrollHeight + 'px';
        }
    }, [filteredFaqs]);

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

    const renderAccordionItem = (faq: FAQItem, actualIndex: number, typographyVariant: 'body-s' | 'body-m' = 'body-s') => (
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
                <div className={`accordion-icon w-[24px] h-[24px] flex items-center justify-center transition-transform duration-300 ease-in-out flex-shrink-0  ${openIndex === actualIndex ? 'open' : ''}`}>
                    <span
                        className="plus-minus-icon relative w-[16px] h-[16px] block 
                        before:content-[''] before:absolute before:bg-[var(--color-violet-40)] before:transition-all before:duration-300 before:ease-in-out before:rounded-[1px]
                        after:content-[''] after:absolute after:bg-[var(--color-violet-40)] after:transition-all after:duration-300 after:ease-in-out after:rounded-[1px]"
                    ></span>
                </div>
            </div>

            <div
                ref={(el) => {
                    contentRefs.current[actualIndex] = el;
                }}
                className={`accordion-content overflow-hidden ${openIndex === actualIndex ? 'open mt-2 mb-4 pr-5' : 'my-0'}`}
                style={{
                    maxHeight: openIndex === actualIndex ? contentRefs.current[actualIndex]?.scrollHeight : 0,
                    opacity: openIndex === actualIndex ? 1 : 0,
                    transition: 'max-height 0.5s ease, opacity 0.3s linear, margin-top 0.2s ease, margin-bottom 0.2s ease'
                }}
            >
                <div className="flex flex-col gap-4">
                    <Typography variant={typographyVariant} dangerouslySetInnerHTML={{ __html: faq.description }}></Typography>
                </div>
            </div>
        </div>
    );

    const currentFaqs = hasCategories ? filteredFaqs : faqs;
    const leftColumnItems = currentFaqs.filter((_, index) => index % 2 === 0);
    const rightColumnItems = currentFaqs.filter((_, index) => index % 2 === 1);

    return (
        <>
            <style>{`
                .plus-minus-icon::before {
                    top: 50%;
                    left: 0;
                    width: 16px;
                    height: 2px;
                    transform: translateY(-50%);
                }
                
                .plus-minus-icon::after {
                    left: 50%;
                    top: 0;
                    width: 2px;
                    height: 16px;
                    transform: translateX(-50%) scaleY(1);
                    transform-origin: center;
                }
                
                .accordion-icon.open .plus-minus-icon::after {
                    transform: translateX(-50%) scaleY(0);
                }
                
                .accordion-icon.open {
                    transform: rotate(180deg);
                }

                
            `}</style>

            <div className='mb-10'>
                <Typography variant='h2-m' className='capitalize'>{data.title}</Typography>
            </div>

            {hasCategories && (
                <>
                    {/* Category Filter Tabs */}
                    <div className="category-filters flex gap-[12px] flex-wrap mb-10">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`category-tab bg-[var(--color-violet-5)] px-6 py-2 rounded-[20px] border-none text-[var(--color-grey-60)] text-body-m cursor-pointer capitalize transition duration-200 ease-in-out hover:bg-[var(--color-violet-10)]  ${selectedCategory === category ? 'active !font-semibold text-white hover:bg-[var(--color-violet-80)] bg-[var(--color-violet-80)]' : ''}`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </>
            )}

            {/* Render by Category */}
            {hasCategories && selectedCategory === 'All' ? (
                // Show all categories separately when "All" is selected
                categories.filter(cat => cat !== 'All').map((category) => {
                    const categoryFaqs = faqs.filter(faq => faq.category === category);
                    const leftItems = categoryFaqs.filter((_, index) => index % 2 === 0);
                    const rightItems = categoryFaqs.filter((_, index) => index % 2 === 1);

                    return (
                        <div key={category} className="mb-10 lg:mb-14 last:mb-0">
                            {/* Category Label */}
                            <div className="category-label mb-3">
                                <Typography variant='h2-s' className='text-[var(--color-violet-80)] font-medium'>{category.toUpperCase()}</Typography>
                            </div>

                            {/* Two Column Accordion Grid */}
                            <div className="accordion-grid block lg:grid lg:grid-cols-2 lg:gap-[50px]">
                                {/* Left Column */}
                                <div className="accordion-container w-full h-auto flex flex-col">
                                    {leftItems.map((faq) => {
                                        const originalIndex = faqs.findIndex(item => item.id === faq.id);
                                        return renderAccordionItem(faq, originalIndex, 'body-m');
                                    })}
                                </div>

                                {/* Right Column */}
                                <div className="accordion-container w-full h-auto flex flex-col">
                                    {rightItems.map((faq) => {
                                        const originalIndex = faqs.findIndex(item => item.id === faq.id);
                                        return renderAccordionItem(faq, originalIndex, 'body-m');
                                    })}
                                </div>
                            </div>
                        </div>
                    );
                })
            ) : hasCategories ? (
                // Show single category when a specific category is selected
                <>
                    {/* Category Label */}
                    <div className="category-label mb-6">
                        <Typography variant='h2-s' className='text-[var(--color-violet-80)] font-medium'>{selectedCategory.toUpperCase()}</Typography>
                    </div>

                    {/* Two Column Accordion Grid */}
                    <div className="accordion-grid block lg:grid lg:grid-cols-2 lg:gap-[50px]">
                        {/* Left Column */}
                        <div className="accordion-container w-full h-auto flex flex-col">
                            {leftColumnItems.map((faq, _idx) => {
                                const originalIndex = currentFaqs.findIndex(item => item.id === faq.id);
                                return renderAccordionItem(faq, originalIndex, 'body-m');
                            })}
                        </div>

                        {/* Right Column */}
                        <div className="accordion-container w-full h-auto flex flex-col">
                            {rightColumnItems.map((faq, _idx) => {
                                const originalIndex = currentFaqs.findIndex(item => item.id === faq.id);
                                return renderAccordionItem(faq, originalIndex, 'body-m');
                            })}
                        </div>
                    </div>
                </>
            ) : (
                // No categories - show all FAQs
                <div className="accordion-grid block lg:grid lg:grid-cols-2 lg:gap-[50px]">
                    {/* Left Column */}
                    <div className="accordion-container w-full h-auto flex flex-col">
                        {leftColumnItems.map((faq, _idx) => {
                            const originalIndex = currentFaqs.findIndex(item => item.id === faq.id);
                            return renderAccordionItem(faq, originalIndex, 'body-m');
                        })}
                    </div>

                    {/* Right Column */}
                    <div className="accordion-container w-full h-auto flex flex-col">
                        {rightColumnItems.map((faq, _idx) => {
                            const originalIndex = currentFaqs.findIndex(item => item.id === faq.id);
                            return renderAccordionItem(faq, originalIndex, 'body-m');
                        })}
                    </div>
                </div>
            )}
        </>
    );
};

export default FAQ;