"use client";

import React, { useState } from "react";
import Typography from "../typography";
import type { ClubWorksData } from "@/types/retailClub/how-club-works.types";
import Image from "next/image";

interface ClubWorksProps {
    data: ClubWorksData;
}

const RetailClubWorks: React.FC<ClubWorksProps> = ({ data }) => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setActiveAccordion(activeAccordion === index ? null : index);
    };

    return (
        <div className="w-full">
            {/* Section header */}
            <div className="mb-8 md:mb-12">
                <Typography variant="h2-s" className="mb-2">
                    {data.title}
                </Typography>
                <Typography variant="h2-m" className="mb-2">
                    {data.sub_title_one}
                </Typography>
            </div>

            {/* Mobile Image - Shows at top on mobile only */}
            <div className="block md:hidden mb-8">
                <div className="relative w-full h-[250px] overflow-hidden rounded-lg">
                    {data.section_accordions.map((item, index) => (
                        <div
                            key={`mobile-image-${index}`}
                            className={`absolute inset-0 transition-all duration-500 ease-out ${activeAccordion === index
                                ? "opacity-100 scale-100"
                                : activeAccordion === null && index === 0
                                    ? "opacity-100 scale-100"
                                    : "opacity-0 scale-95"
                                }`}
                        >
                            <Image
                                src={item?.media_desktop?.url || "/images/DefaultImage.png"}
                                alt={item.tilte || ""}
                                fill
                                className="object-cover"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="relative">
                {/* Desktop Image container - positioned absolutely on the right */}
                <div className="hidden md:block absolute right-0 top-0 w-[400px] h-[350px] overflow-hidden">
                    {data.section_accordions.map((item, index) => (
                        <div
                            key={`image-${index}`}
                            className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${hoveredIndex === index
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-4"
                                }`}
                        >
                            <Image
                                src={item?.media_desktop?.url || "/images/DefaultImage.png"}
                                alt={item.tilte || ""}
                                fill
                                className="object-cover rounded-lg"
                            />
                        </div>
                    ))}
                </div>

                <div className="">
                    {data.section_accordions.map((item, index) => (
                        <React.Fragment key={index}>
                            {/* Desktop Layout - Hover based */}
                            <div
                                className="hidden md:block group cursor-pointer py-6 border-b border-b-[var(--color-violet-10)] transition-all duration-500"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <div className="flex gap-8">
                                    <Typography
                                        variant="h2-s"
                                        className={`uppercase min-w-[80px] mt-[10px] transition-colors duration-500 ${hoveredIndex === index
                                            ? "text-[var(--color-violet-100)]"
                                            : "text-[var(--color-grey-60)] opacity-[0.6]"
                                            }`}
                                    >
                                        {`Step 0${index + 1}`}
                                    </Typography>

                                    <div className="flex-1">
                                        <Typography
                                            variant="body-xl"
                                            className={`mb-1.5 transition-colors duration-500 ${hoveredIndex === index
                                                ? "text-[var(--color-violet-100)]"
                                                : "text-[var(--color-grey-60)] opacity-[0.6]"
                                                }`}
                                        >
                                            {item.tilte}
                                        </Typography>

                                        <div
                                            className={`grid transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] w-[65%] ${hoveredIndex === index
                                                ? "grid-rows-[1fr] opacity-100"
                                                : "grid-rows-[0fr] opacity-0"
                                                }`}
                                        >
                                            <div className="overflow-hidden">
                                                <Typography
                                                    variant="body-xs"
                                                    className={`text-[var(--color-grey-40)] pt-2 pb-1 transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${hoveredIndex === index
                                                        ? "translate-y-0"
                                                        : "-translate-y-2"
                                                        }`}
                                                >
                                                    {item.description}
                                                </Typography>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Mobile Layout - Click Accordion */}
                            <div
                                className="md:hidden cursor-pointer py-4 border-b border-b-[var(--color-violet-10)] transition-all duration-500"
                                onClick={() => toggleAccordion(index)}
                            >
                                <div className="flex items-center justify-between">
                                    <Typography
                                        variant="body-m"
                                        className={`flex-1 pr-4 transition-colors duration-300 ${activeAccordion === index
                                            ? "text-[var(--color-violet-100)]"
                                            : "text-[var(--color-grey-80)]"
                                            }`}
                                    >
                                        {`Step ${index + 1}: ${item.tilte}`}
                                    </Typography>

                                    {/* Plus/Minus Icon */}
                                    <div className="relative w-6 h-6 flex items-center justify-center flex-shrink-0">
                                        <span
                                            className={`absolute w-4 h-[2px] bg-[var(--color-violet-40)] transition-all duration-300 ease-out`}
                                        />
                                        <span
                                            className={`absolute w-4 h-[2px] bg-[var(--color-violet-40)] transition-all duration-300 ease-out ${activeAccordion === index ? "rotate-0 opacity-0" : "rotate-90"
                                                }`}
                                        />
                                    </div>
                                </div>

                                {/* Accordion Content */}
                                <div
                                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${activeAccordion === index
                                        ? "grid-rows-[1fr] opacity-100"
                                        : "grid-rows-[0fr] opacity-0"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <Typography
                                            variant="body-xs"
                                            className={`text-[var(--color-grey-40)] pt-3 pb-1 transition-all duration-500 ease-out ${activeAccordion === index
                                                ? "translate-y-0 opacity-100"
                                                : "-translate-y-2 opacity-0"
                                                }`}
                                        >
                                            {item.description}
                                        </Typography>
                                    </div>
                                </div>
                            </div>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RetailClubWorks;