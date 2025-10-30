"use client";
import React, { useState, useEffect, useRef } from "react";
import Typography from "../typography";
import Image from "next/image";

interface TimelineSliderProps {
  sub_title: string;
  title: string;
  section_cards: {
    description: string;
    sub_title: string;
    tilte: string;
    media_desktop: {
      alternativeText: string;
      url: string;
    };
    media_mobile: {
      alternativeText: string;
      url: string;
    };
  }[];
}

const TimelineSlider = ({ data }: { data: TimelineSliderProps }) => {
  const { sub_title, section_cards, title } = data;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progressWidth, setProgressWidth] = useState("0px");

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const SLIDE_DURATION = 4000; // 4 seconds per slide

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsPlaying(true); // Start auto-timer
        } else {
          setIsPlaying(false); // Pause when out of view
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const getProgressWidth = () => {
    if (!timelineRef.current) return "0px";

    const dots = timelineRef.current.querySelectorAll("button");
    if (!dots || dots?.length === 0) return "0px";

    const dot = dots[currentIndex] as HTMLButtonElement;
    const containerRect = timelineRef.current.getBoundingClientRect();
    const dotRect = dot.getBoundingClientRect();
    const center = dotRect.left + dotRect.width / 2 - containerRect.left;

    return `${center}px`;
  };

  useEffect(() => {
    setProgressWidth(getProgressWidth());
  }, [currentIndex]);

  // Auto advance slides
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % section_cards?.length);
      }, SLIDE_DURATION);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, section_cards?.length]);

  const handlePointClick = (index: number) => {
    setCurrentIndex(index);

    if (intervalRef.current) clearInterval(intervalRef.current);
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % section_cards?.length);
      }, SLIDE_DURATION);
    }
  };

  const currentData = section_cards[currentIndex];

  return (
    <div
      ref={sectionRef}
      className="min-h-screen items-center justify-center hidden lg:flex"
    >
      <div className="w-full">
        {/* Header */}
        <div className="mb-16 custom-container mx-auto">
          {title && (
            <Typography
              variant="h2-s"
              className="text-grey-60 tracking-[1.96px]"
            >
              {title}
            </Typography>
          )}
          {sub_title && <Typography variant="h2-m">{sub_title}</Typography>}
        </div>

        {/* Content Area */}
        <div className="flex flex-col lg:flex-row justify-between gap-[97px] items-center mb-20 min-h-[350px] px-[80px] xl:px-[300px]">
          <div
            key={`content-${currentIndex}`}
            className="w-[60%] animate-fadeIn"
          >
            {currentData?.tilte && (
              <Typography variant="body-m">{currentData.tilte}</Typography>
            )}
            {currentData?.sub_title && (
              <Typography variant="h3">{currentData.sub_title}</Typography>
            )}
            {currentData?.description && (
              <Typography
                variant="body-m"
                dangerouslySetInnerHTML={{ __html: currentData.description }}
              ></Typography>
            )}
          </div>

          {currentData?.media_desktop?.url ? (
            <div
              key={`image-${currentIndex}`}
              className="w-[30%] animate-fadeInDelay"
            >
              <img
                src={currentData?.media_desktop?.url}
                alt={currentData.tilte}
                className="w-full h-72 object-cover rounded-2xl shadow-xl"
              />
            </div>
          ) : (
            <div
              key={`image-${currentIndex}`}
              className="flex-1 animate-fadeInDelay"
            >
              <Image
                src={"/images/DefaultImage.png"}
                width={343}
                height={395}
                alt=""
                className="w-full h-72"
              />
            </div>
          )}
        </div>

        {/* Timeline */}
        <div
          ref={timelineRef}
          className="relative flex justify-evenly items-center"
        >
          {/* Background Line */}
          <div className="absolute top-[12%] left-0 right-0 h-[2px] bg-gray-200 -translate-y-1/2 z-0" />

          {/* Progress Line */}
          <div
            className="absolute top-[12%] left-0 h-[3px] bg-[#6D52AD] -translate-y-1/2 z-10 transition-all duration-500 ease-in-out"
            style={{ width: progressWidth }}
          />

          {/* Timeline Points */}
          {section_cards.length > 0 &&
            section_cards.map((item, index) => (
              <button
                key={index}
                onClick={() => handlePointClick(index)}
                className="relative z-20 text-center cursor-pointer group transition-all duration-300 h-20"
              >
                <div
                  className={`
                  mx-auto mb-3 rounded-full transition-all duration-300
                  ${
                    index <= currentIndex
                      ? "w-4 h-4 bg-[#E3D8FF] border-4 border-[#6D52AD]"
                      : "w-3 h-3 bg-[#E3D8FF]"
                  }
                `}
                />
                <Typography
                  variant="body-s"
                  className={`transition-colors duration-300 font-semibold font-inter ${
                    index === currentIndex ? "text-[#6D52AD]" : "text-[#E3D8FF]"
                  }`}
                >
                  {item.tilte}
                </Typography>
                <div
                  className={`text-xs max-w-[100px] leading-tight transition-colors duration-300 h-6 ${
                    index === currentIndex ? "text-grey-60" : "text-[#E3D8FF]"
                  }`}
                >
                  {item.sub_title}
                </div>
              </button>
            ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDelay {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s forwards;
        }

        .animate-fadeInDelay {
          animation: fadeInDelay 0.6s 0.2s forwards;
          animation-fill-mode: both;
        }

        .border-3 {
          border-width: 3px;
        }
      `}</style>
    </div>
  );
};

export default TimelineSlider;
