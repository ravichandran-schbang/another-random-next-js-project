"use client";
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Typography from "../typography";
import clsx from "clsx";

interface CustomerFirstProps {
  section_cards: {
    title: string;
    description: string;
  }[];
  section_media_desktop: {
    url: string;
    alternativeText: string | null;
    mime: string;
  };
  section_media_mobile: {
    url: string;
    alternativeText: string | null;
    mime: string;
  };
}

gsap.registerPlugin(ScrollTrigger);

export default function CustomerFirst({ data }: { data: CustomerFirstProps }) {
  const { section_cards, section_media_desktop } = data;
  const circleRef = useRef<SVGCircleElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const circle = circleRef.current;

    // Check if element is actually rendered by checking its bounding box
    if (!circle) return;

    const rect = circle.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      // Element is hidden (display: none or hidden CSS)
      return;
    }

    const ctx = gsap.context(() => {
      const cards = cardsRef.current;
      const length = circle.getTotalLength() || 0;

      // Check if mobile
      const isMobile = window.innerWidth < 768;

      // Adjust scroll distance based on device
      const scrollDistance = isMobile ? "+=400" : "+=2500";

      // Initial state
      gsap.set(circle, {
        strokeDasharray: length + 2,
        strokeDashoffset: length + 2,
      });

      // Only set cards initial state on desktop
      if (!isMobile) {
        gsap.set(cards, { opacity: 0, y: 40 });
      }

      gsap.fromTo(
        ".logo",
        {
          opacity: 0,
          scale: 0.6,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          scrollTrigger: {
            trigger: ".logo",
            start: "top center",
            scrub: 1,
          },
        }
      );

      // Timeline with pinned section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: scrollDistance,
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Circle draw (entire 360°)
      tl.to(circle, {
        strokeDashoffset: 0,
        ease: "none",
        duration: 3,
      });

      // Only animate cards on desktop
      if (!isMobile) {
        // Appear cards based on circle progress
        tl.to(
          cards[1], // right card
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "none",
          },
          0.1
        );

        tl.to(
          cards[2], // bottom card
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "none",
          },
          0.6
        );

        tl.to(
          cards[0], // left card
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: "none",
          },
          2.0
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={containerRef}
        className="relative h-[calc(100vh-120px)] md:h-[calc(100vh+80px)] flex items-center justify-center overflow-hidden bg-white"
      >
        {/* Center logo */}
        <div className="w-[116px] md:w-[170px] h-[116px] md:h-[170px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 logo">
          <Image
            src={section_media_desktop?.url || "/images/DefaultImage.png"}
            alt="logo"
            width={170}
            height={170}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Circle */}
        <svg
          className="absolute w-[400px] h-[400px] md:w-[570px] md:h-[570px]"
          viewBox="0 0 200 200"
        >
          <circle
            ref={circleRef}
            cx="100"
            cy="100"
            r="80"
            stroke="#F3EDF8"
            strokeWidth="1"
            fill="none"
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "50% 50%",
            }}
          />
        </svg>

        {/* Cards - Desktop only */}
        {section_cards?.length > 0 && (
          <div className="hidden md:flex justify-center">
            {section_cards?.map((item, index) => (
              <div
                key={index}
                ref={(el) => {
                  if (el) cardsRef.current[index] = el;
                }}
                className={clsx(
                  "bg-violet-5 rounded-3xl py-4 px-6 absolute opacity-0 transition-all",
                  index === 0 &&
                    "top-[20%] left-[4%] xl:left-[18%] max-w-[300px]",
                  index === 1 &&
                    "top-[20%] right-[4%] xl:right-[18%] max-w-[300px]",
                  index === 2 &&
                    "bottom-[20%] lg:bottom-[10%] xl:bottom-[12%] max-w-[480px]"
                )}
              >
                {item?.title && (
                  <Typography
                    variant="body-xl"
                    className="text-center font-bold"
                  >
                    {item.title}
                  </Typography>
                )}
                {item?.description && (
                  <Typography
                    variant="body-m"
                    className="pt-2 text-center text-gray-600"
                  >
                    {item.description}
                  </Typography>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mobile */}
      {section_cards?.length > 0 && (
        <div className="block md:hidden relative -mt-40">
          {section_cards?.map((item, index) => (
            <div
              key={index}
              className="bg-violet-5 rounded-3xl py-4 px-6 transition-all mb-4"
            >
              {item?.title && (
                <Typography variant="body-xl" className="text-center font-bold">
                  {item.title}
                </Typography>
              )}
              {item?.description && (
                <Typography
                  variant="body-m"
                  className="pt-2 text-center text-gray-600"
                >
                  {item.description}
                </Typography>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
