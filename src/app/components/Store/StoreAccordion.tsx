"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Plus, Minus, MapPin } from "lucide-react";
import Typography from "../typography";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface AccordionItem {
  id: string;
  openingHours: {
    day: string;
    time: string;
  }[];
  title: string;
  address: string;
  pincode: string;
  linkText?: string;
  telephone: string;
}

const StoreAccordion: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Refs
  const startTimeRef = useRef<number>(Date.now());
  const pausedTimeRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const accordionItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const accordionContainerRef = useRef<HTMLDivElement>(null);

  // Config
  const AUTOPLAY_DURATION = 5000;
  const TRANSITION_DURATION = 400;

  // Sample Data
  const accordionData: AccordionItem[] = [
    {
      id: "01",
      openingHours: [
        { day: "Mon-Fri", time: "8:00 AM - 8:00 PM" },
        { day: "Sat", time: "9:00 AM - 4:00 PM" },
        { day: "Sun", time: "9:00 AM - 3:00 PM" },
      ],
      title: "Barking",
      address: "125 River Road, Barking",
      pincode: "IG11 0EG",
      linkText: "GET DIRECTIONS",
      telephone: "Telephone: 020 8594 9494",
    },
    {
      id: "02",
      openingHours: [
        { day: "Mon-Fri", time: "8:00 AM - 8:00 PM" },
        { day: "Sat", time: "9:00 AM - 4:00 PM" },
        { day: "Sun", time: "9:00 AM - 3:00 PM" },
      ],
      title: "Barking",
      address: "125 River Road, Barking",
      pincode: "IG11 0EG",
      linkText: "GET DIRECTIONS",
      telephone: "Telephone: 020 8594 9494",
    },
    {
      id: "03",
      openingHours: [
        { day: "Mon-Fri", time: "8:00 AM - 8:00 PM" },
        { day: "Sat", time: "9:00 AM - 4:00 PM" },
        { day: "Sun", time: "9:00 AM - 3:00 PM" },
      ],
      title: "Barking",
      address: "125 River Road, Barking",
      pincode: "IG11 0EG",
      linkText: "GET DIRECTIONS",
      telephone: "Telephone: 020 8594 9494",
    },
    {
      id: "04",
      openingHours: [
        { day: "Mon-Fri", time: "8:00 AM - 8:00 PM" },
        { day: "Sat", time: "9:00 AM - 4:00 PM" },
        { day: "Sun", time: "9:00 AM - 3:00 PM" },
      ],
      title: "Barking",
      address: "125 River Road, Barking",
      pincode: "IG11 0EG",
      linkText: "GET DIRECTIONS",
      telephone: "Telephone: 020 8594 9494",
    },
    {
      id: "05",
      openingHours: [
        { day: "Mon-Fri", time: "8:00 AM - 8:00 PM" },
        { day: "Sat", time: "9:00 AM - 4:00 PM" },
        { day: "Sun", time: "9:00 AM - 3:00 PM" },
      ],
      title: "Barking",
      address: "125 River Road, Barking",
      pincode: "IG11 0EG",
      linkText: "GET DIRECTIONS",
      telephone: "Telephone: 020 8594 9494",
    },
  ];

  // GSAP scroll animation
  useEffect(() => {
    if (hasAnimated) return;

    gsap.set(accordionItemRefs.current.filter(Boolean), {
      opacity: 0,
      x: 100,
    });

    const scrollTrigger = ScrollTrigger.create({
      trigger: accordionContainerRef.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(accordionItemRefs.current.filter(Boolean), {
          opacity: 1,
          x: 0,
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
  }, [hasAnimated]);

  // Dynamic height
  // const getContentHeight = (index: number) => {
  //   if (!contentRefs.current[index]) return "0px";
  //   return `${contentRefs.current[index].scrollHeight}px`;
  // };

  // Next Accordion autoplay
  const moveToNextAccordion = useCallback(() => {
    setIsTransitioning(true);
    const nextIndex = (activeIndex + 1) % accordionData.length;

    setTimeout(() => {
      setActiveIndex(nextIndex);
      setTimeout(() => {
        setIsTransitioning(false);
      }, TRANSITION_DURATION);
    }, 50);
  }, [activeIndex, accordionData.length]);

  // Autoplay Timer
  const startTimer = useCallback(() => {
    startTimeRef.current = Date.now();
    pausedTimeRef.current = 0;
    setIsPaused(false);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    timeoutRef.current = setTimeout(() => {
      moveToNextAccordion();
    }, AUTOPLAY_DURATION);
  }, [moveToNextAccordion]);

  // Handle Accordion Click
  const handleAccordionClick = (index: number) => {
    if (index !== activeIndex && !isTransitioning) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }

      setIsTransitioning(true);

      setTimeout(() => {
        setActiveIndex(index);
        setTimeout(() => {
          setIsTransitioning(false);
        }, TRANSITION_DURATION);
      }, 50);
    }
  };

  // Effect for autoplay
  // useEffect(() => {
  //   if (isAutoPlay && !isPaused && !isTransitioning) {
  //     startTimer();
  //   }

  //   const currentAnimationFrame = animationFrameRef.current;

  //   return () => {
  //     if (timeoutRef.current) {
  //       clearTimeout(timeoutRef.current);
  //       timeoutRef.current = null;
  //     }
  //     if (currentAnimationFrame) {
  //       cancelAnimationFrame(currentAnimationFrame);
  //     }
  //   };
  // }, [activeIndex, isAutoPlay, isTransitioning, isPaused, startTimer]);

  return (
    <div className="overflow-hidden">
      <div className="w-full h-full ">
        <div
          className="space-y-6 lg:h-[600px] lg:overflow-y-auto overflow-x-hidden data-lenis-prevent scroll-container"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          ref={accordionContainerRef}
        >
          {accordionData.map((item, index) => (
            <div
              className={`border-b border-[var(--color-violet-10)] lg:mr-2`}
              key={item.id}
            >
              <div
                key={item.id}
                ref={(el) => {
                  accordionItemRefs.current[index] = el;
                }}
                className={`accordion-item relative cursor-pointer transition-all lg:px-6 py-4  ${
                  index === activeIndex
                    ? "opacity-100 active lg:bg-[#F3EDF8] rounded-2xl mb-4"
                    : "opacity-60 hover:opacity-80"
                }`}
                style={{
                  transitionDuration: `${TRANSITION_DURATION}ms`,
                  transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                }}
                onClick={() => handleAccordionClick(index)}
              >
                {/* Header */}
                <div
                  className={`relative pb-5 transition-all`}
                  style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
                >
                  <div className="accordion-header flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          {/* Title + Address + Pincode */}
                          <div className={`flex flex-col gap-1 `}>
                            <div className="flex items-center gap-1 mb-2 lg:mb-4">
                              <MapPin
                                className={`w-5 h-5  ${
                                  index === activeIndex
                                    ? "text-[#501573]"
                                    : "text-[#1E1E1E]"
                                }`}
                              />
                              <Typography
                                variant="stat-label"
                                className={`transition-colors  ${
                                  index === activeIndex
                                    ? "text-[#501573]"
                                    : "text-[var(--color-foreground)]"
                                }`}
                                style={{
                                  transitionDuration: `${TRANSITION_DURATION}ms`,
                                }}
                              >
                                {item.title}
                              </Typography>
                            </div>

                            <Typography
                              variant="body-m"
                              className={`text-foreground ${
                                index != activeIndex && "lg:mb-[11px]"
                              } `}
                            >
                              {item.address}
                            </Typography>

                            <Typography
                              variant="body-m"
                              className="text-[#1e1e1e]"
                            >
                              {item.pincode}
                            </Typography>
                          </div>

                          {/* Plus/Minus Icon */}
                          <div className="ml-4 flex-shrink-0">
                            <div
                              className={`w-8 h-8 flex items-center justify-center transition-all text-[var(--color-violet-20)]`}
                              style={{
                                transitionDuration: `${TRANSITION_DURATION}ms`,
                              }}
                            >
                              {index === activeIndex ? (
                                <Minus className="w-5 h-4" />
                              ) : (
                                <Plus className="w-5 h-5" />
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
                      height: index === activeIndex ? "270px" : "0px",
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
                        {item.telephone}
                      </Typography>

                      {/* Opening Hours */}
                      <div className="mt-6">
                        <p className="font-workSans font-medium text-[#1E1E1E] text-base">
                          OPENING HOURS
                        </p>
                        {item.openingHours.map((hour, idx) => (
                          <div key={idx} className="flex gap-[32px] mt-2">
                            <div className="w-[20%]">
                              <Typography
                                variant="body-m"
                                className="text-[var(--color-foreground)] mb-1"
                              >
                                {hour.day}
                              </Typography>
                            </div>
                            <div className="w-[80%]">
                              <Typography
                                variant="body-m"
                                className="text-[var(--color-foreground)] mb-1"
                              >
                                {hour.time}
                              </Typography>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Button */}
                      <div className="flex justify-between flex-wrap">
                        {item.linkText && (
                          <button className="py-3 px-6 flex items-center cursor-pointer gap-2 border-[1px] border-[#6D52AD] rounded-[32px] text-base text-[#6D52AD] font-medium font-workSans tracking-[1px] mt-6">
                            <div className="w-2 h-2 bg-[#E3D8FF] rounded-[50%] "></div>
                            {item.linkText}
                          </button>
                        )}
                        {
                          <button className="py-3 px-6 flex items-center cursor-pointer gap-2 border-[1px] border-[#6D52AD] rounded-[32px] text-base text-[#6D52AD] font-medium font-workSans tracking-[1px] mt-6 block lg:hidden">
                            <div className="w-2 h-2 bg-[#E3D8FF] rounded-[50%] "></div>
                            CALL STORE
                          </button>
                        }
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
