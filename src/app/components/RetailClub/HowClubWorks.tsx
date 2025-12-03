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

    return (
        <div className="w-full">
            {/* Section header */}
            <div className="mb-12">
                <Typography variant="h2-s" className="mb-2">
                    {data.title}
                </Typography>
                <Typography variant="h2-m" className="mb-2">
                    {data.sub_title_one}
                </Typography>
            </div>

            <div className="relative">
                {/* Image container - positioned absolutely on the right */}
                <div className="absolute right-0 top-0 w-[400px] h-[350px] overflow-hidden">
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
                        <div
                            key={index}
                            className="group cursor-pointer py-6 border-b border-b-[var(--color-violet-10)] transition-all duration-500"
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <div className="flex gap-8">
                                <Typography
                                    variant="h2-s"
                                    className={`uppercase min-w-[80px] mt-[10px] transition-colors duration-500 ${hoveredIndex === index
                                        ? "text-[var(--color-violet-100)] "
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
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RetailClubWorks;