"use client";
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Typography from "../typography";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

export default function CustomerFirst() {
  const circleRef = useRef<SVGCircleElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const circle = circleRef.current;
      const cards = cardsRef.current;
      const length = circle?.getTotalLength?.() || 0;

      // Initial state
      gsap.set(circle, {
        strokeDasharray: length + 2,
        strokeDashoffset: length + 2,
      });
      gsap.set(cards, { opacity: 0, y: 40 });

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
          end: "+=2500",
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

      // Appear cards based on circle progress
      // (We position these at fractional progress points)
      tl.to(
        cards[1], // right card
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "none",
        },
        0.1 // around when circle reaches right quadrant
      );

      tl.to(
        cards[2], // bottom card
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "none",
        },
        0.6 // around bottom quadrant
      );

      tl.to(
        cards[0], // left card
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "none",
        },
        2.0 // near end of circle
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const data = [
    {
      title: "Our Purpose",
      description:
        "Enabling every community to thrive locally by supporting retailers & suppliers and creating opportunities for our people.",
    },
    {
      title: "Our Vision",
      description:
        "To always be the number one choice for independent retailers through our growing network of depots across the UK.",
    },
    {
      title: "Our Mission",
      description:
        "Committed to offering competitive prices, unrivalled service, flagship connected depots, and the range of products our customers want, always available when they need it.",
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative h-[calc(100vh+80px)] flex items-center justify-center overflow-hidden bg-white"
    >
      {/* Center logo */}
      <div className="w-[170px] h-[170px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 logo">
        <Image
          src="/images/aboutcustomerlogo.png"
          alt="logo"
          width={170}
          height={170}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Circle */}
      <svg width="570" height="570" viewBox="0 0 200 200" className="absolute">
        <circle
          ref={circleRef}
          cx="100"
          cy="100"
          r="80"
          stroke="#F3EDF8"
          strokeWidth="1"
          fill="none"
          style={{
            transform: "rotate(-90deg)", // start from top
            transformOrigin: "50% 50%",
          }}
        />
      </svg>

      {/* Cards */}
      {data.map((item, index) => (
        <div
          key={index}
          ref={(el) => {
            if (el) cardsRef.current[index] = el;
          }}
          className={clsx(
           " bg-violet-5 rounded-3xl py-4 px-6 md:absolute opacity-0 transition-all",
            index === 0 && "top-[20%] left-[4%] xl:left-[18%] max-w-[300px]",
            index === 1 && "top-[20%] right-[4%] xl:right-[18%] max-w-[300px]",
            index === 2 && "bottom-[20%] lg:bottom-[10%] xl:bottom-[12%] max-w-[480px]"
          )}
        >
          <Typography variant="body-xl" className="text-center font-bold">
            {item.title}
          </Typography>
          <Typography
            variant="body-m"
            className="pt-2 text-center text-gray-600"
          >
            {item.description}
          </Typography>
        </div>
      ))}
    </section>
  );
}