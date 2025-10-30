"use client";

import React, { useState, useEffect, useRef } from "react";
import { Plus, Minus, MapPin } from "lucide-react";
import Typography from "../typography";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Depot } from "../../../types/storeLocator.type";

gsap.registerPlugin(ScrollTrigger);

interface StoreAccordionProps {
  depots: Depot[];
  activeDepotId: string | null;
  onDepotClick: (depot: Depot | null) => void; // Changed to accept null
  loading?: boolean;
}

const StoreAccordion: React.FC<StoreAccordionProps> = ({
  depots,
  activeDepotId,
  onDepotClick,
  loading = false,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Refs
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const accordionItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const accordionContainerRef = useRef<HTMLDivElement>(null);

  // Config
  const TRANSITION_DURATION = 400;

  // Update active index when activeDepotId changes
  useEffect(() => {
    if (activeDepotId) {
      const index = depots.findIndex((depot) => depot.id === activeDepotId);
      if (index !== -1 && index !== activeIndex) {
        setActiveIndex(index);
      }
    } else {
      setActiveIndex(-1);
    }
  }, [activeDepotId, depots, activeIndex]);

  // GSAP scroll animation
  useEffect(() => {
    if (hasAnimated || depots.length === 0) return;

    gsap.set(accordionItemRefs.current.filter(Boolean), {
      opacity: 0,
      y: 300,
    });

    const scrollTrigger = ScrollTrigger.create({
      trigger: accordionContainerRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(accordionItemRefs.current.filter(Boolean), {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power1.in",
          stagger: 0.15,
          onComplete: () => {
            setHasAnimated(true);
          },
        });
      },
    });

    return () => {
      scrollTrigger.kill();
    };
  }, [hasAnimated, depots.length]);

  // Handle Accordion Click
  const handleAccordionClick = (index: number, depot: Depot) => {
    if (isTransitioning) return;

    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    setIsTransitioning(true);

    if (index === activeIndex) {
      setTimeout(() => {
        setActiveIndex(-1);
        onDepotClick(null);
        setTimeout(() => {
          setIsTransitioning(false);
        }, TRANSITION_DURATION);
      }, 50);
    } else {
      setTimeout(() => {
        setActiveIndex(index);
        onDepotClick(depot);
        setTimeout(() => {
          setIsTransitioning(false);
        }, TRANSITION_DURATION);
      }, 50);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full py-8">
        <div className="text-gray-500" role="status">
          <span className="sr-only">Loading...</span>
          Loading depots...
        </div>
      </div>
    );
  }

  if (depots.length === 0) {
    return (
      <div className="flex items-center justify-center h-full py-8">
        <div className="text-gray-500">No depots found</div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <div className="w-full h-full">
        <div
          className="space-y-6 lg:h-[510px] lg:overflow-y-auto overflow-x-hidden data-lenis-prevent scroll-container"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          ref={accordionContainerRef}
        >
          {depots.map((depot, index) => (
            <div
              className={``}
              key={depot.id}
            >
              <div
                ref={(el) => {
                  accordionItemRefs.current[index] = el;
                }}
                className={`accordion-item relative border-b border-[var(--color-violet-10)] lg:mr-2 cursor-pointer transition-all lg:px-6 py-4 ${index === activeIndex
                  ? "opacity-100 active lg:bg-[#F3EDF8] rounded-2xl mb-4"
                  : "opacity-60 hover:opacity-80"
                  }`}
                style={{
                  transitionDuration: `${TRANSITION_DURATION}ms`,
                  transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                }}
                onClick={() => handleAccordionClick(index, depot)}
              >
                {/* Header */}
                <div
                  className={`relative pb-5 transition-all`}
                  style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
                >
                  <div className="accordion-header flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          {/* Title + Address + Pincode */}
                          <div className={`flex flex-col gap-1`}>
                            <div className="flex items-center gap-1 mb-2 lg:mb-4">
                              <MapPin
                                className={`w-5 h-5 ${index === activeIndex
                                  ? "text-[#501573]"
                                  : "text-[#1E1E1E]"
                                  }`}
                              />
                              <Typography
                                variant="stat-label"
                                className={`transition-colors ${index === activeIndex
                                  ? "text-[#501573]"
                                  : "text-[var(--color-foreground)]"
                                  }`}
                                style={{
                                  transitionDuration: `${TRANSITION_DURATION}ms`,
                                }}
                              >
                                {depot.name}
                              </Typography>
                            </div>

                            <Typography
                              variant="body-m"
                              className={`text-foreground ${index !== activeIndex && "lg:mb-[11px]"
                                }`}
                            >
                              {depot.address1}
                            </Typography>

                            <Typography
                              variant="body-m"
                              className="text-[#1e1e1e]"
                            >
                              {depot.postCode}
                            </Typography>
                          </div>

                          {/* Plus/Minus Icon */}
                          <div className="ml-4 flex-shrink-0">
                            <div
                              className={`w-12 h-12 flex items-center justify-center transition-all text-[var(--color-violet-20)]`}
                              style={{
                                transitionDuration: `${TRANSITION_DURATION}ms`,
                              }}
                            >
                              {index === activeIndex ? (
                                <Minus className="w-8 h-6" />
                              ) : (
                                <Plus className="w-6 h-6" />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Content */}
                  <div
                    className="accordion-content overflow-hidden transition-all"
                    style={{
                      height: index === activeIndex ? "auto" : "0px",
                      opacity: index === activeIndex ? 1 : 0,
                      transitionDuration: `${TRANSITION_DURATION}ms`,
                      transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                      transitionProperty: "height, opacity",
                    }}
                  >
                    <div
                      ref={(el) => {
                        contentRefs.current[index] = el;
                      }}
                      className="transition-transform"
                      style={{
                        transform:
                          index === activeIndex
                            ? "translateY(0)"
                            : "translateY(-10px)",
                        transitionDuration: `${TRANSITION_DURATION}ms`,
                        transitionDelay:
                          index === activeIndex ? "100ms" : "0ms",
                      }}
                    >
                      {/* Telephone */}
                      <Typography
                        variant="body-m"
                        className="text-[var(--color-foreground)] mb-3"
                      >
                        Telephone: {depot.mobile}
                      </Typography>

                      {/* Opening Hours */}
                      <div className="mt-6">
                        <Typography variant="body-m">OPENING HOURS</Typography>

                        <div className="flex gap-10 mt-2">
                          {/* Even index data */}
                          <div className="w-1/2">
                            {depot.timings.regulars
                              .filter((_, idx) => idx % 2 === 0)
                              .map((timing, idx) => (
                                <div key={idx} className="flex gap-[32px] mt-2">
                                  <div className="w-[40%]">
                                    <Typography
                                      variant="body-m"
                                      className="text-[var(--color-foreground)] mb-1"
                                    >
                                      {timing.name}
                                    </Typography>
                                  </div>
                                  <div className="w-[60%]">
                                    <Typography
                                      variant="body-m"
                                      className="text-[var(--color-foreground)] mb-1"
                                    >
                                      {timing.openingTime}
                                    </Typography>
                                  </div>
                                </div>
                              ))}
                          </div>

                          {/* Odd index data */}
                          <div className="w-1/2">
                            {depot.timings.regulars
                              .filter((_, idx) => idx % 2 !== 0)
                              .map((timing, idx) => (
                                <div key={idx} className="flex gap-[32px] mt-2">
                                  <div className="w-[40%]">
                                    <Typography
                                      variant="body-m"
                                      className="text-[var(--color-foreground)] mb-1"
                                    >
                                      {timing.name}
                                    </Typography>
                                  </div>
                                  <div className="w-[60%]">
                                    <Typography
                                      variant="body-m"
                                      className="text-[var(--color-foreground)] mb-1"
                                    >
                                      {timing.openingTime}
                                    </Typography>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                      </div>

                      {/* Buttons */}
                      <div className="flex justify-between flex-wrap">
                        <a
                          href={depot.bried}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-6 flex items-center cursor-pointer gap-2 border-[1px] border-[#6D52AD] rounded-[32px] text-base text-[#6D52AD] font-medium font-workSans tracking-[1px] mt-6"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="w-2 h-2 bg-[#E3D8FF] rounded-[50%]"></div>
                          GET DIRECTIONS
                        </a>
                        <a
                          href={`tel:${depot.mobile}`}
                          className="py-3 px-6 items-center cursor-pointer gap-2 border-[1px] border-[#6D52AD] rounded-[32px] text-base text-[#6D52AD] font-medium font-workSans tracking-[1px] mt-6 flex lg:hidden"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="w-2 h-2 bg-[#E3D8FF] rounded-[50%]"></div>
                          CALL STORE
                        </a>
                      </div>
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

export default StoreAccordion;