"use client";
import React, { useState, useEffect, useRef } from "react";
import Typography from "../typography";
import Image from "next/image";

const TimelineSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progressWidth, setProgressWidth] = useState("0px");

  const intervalRef = useRef(null);
  const SLIDE_DURATION = 4000; // 4 seconds per slide

  const timelineData = [
    {
      year: "1976",
      title: "The Beginning",
      description:
        "Three brothers, KR, SR and JR Dhamecha, turned a vision into Dhamecha Cash & Carry.",
      image:
        "",
    },
    {
      year: "1980",
      title: "A Bigger New Beginning",
      description:
        "Expansion into new markets and establishing our presence as a trusted wholesale partner.",
      image:
        "",
    },
    {
      year: "1990",
      title: "Our Expansion Story",
      description:
        "Opening multiple locations and diversifying our product range to serve growing customer needs.",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    },
    {
      year: "2000",
      title: "Years of Innovation",
      description:
        "Implementing cutting-edge technology and modernizing our supply chain operations.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    },
    {
      year: "2010",
      title: "Digital Transformation",
      description:
        "Embracing e-commerce and digital solutions to better serve our customers in the modern age.",
      image:
        "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&h=400&fit=crop",
    },
    {
      year: "2020",
      title: "A Resilient Future",
      description:
        "Adapting to new challenges and continuing our legacy of excellence in wholesale distribution.",
      image:
        "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&h=400&fit=crop",
    },
  ];
  const timelineRef = useRef(null);

  // Calculate progress width
  const getProgressWidth = () => {
    const index = currentIndex;

    if (!timelineRef.current) return "0%";

    const dots = timelineRef.current.querySelectorAll("button");
    if (!dots || dots.length === 0) return "0%";

    // Get the center position of the current dot relative to container
    const dot = dots[index];
    const containerRect = timelineRef.current.getBoundingClientRect();
    const dotRect = dot.getBoundingClientRect();

    const center = dotRect.left + dotRect.width / 2 - containerRect.left;

    return `${center}px`;
  };

  useEffect(() => {
    if (!timelineRef.current) return;

    const dots = timelineRef.current.querySelectorAll("button");
    if (!dots || dots.length === 0) return;

    const dot = dots[currentIndex];
    const containerRect = timelineRef.current.getBoundingClientRect();
    const dotRect = dot.getBoundingClientRect();

    const center = dotRect.left + dotRect.width / 2 - containerRect.left;

    setProgressWidth(`${center}px`);
  }, [currentIndex]);

  // Auto advance slides
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % timelineData.length);
      }, SLIDE_DURATION);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, timelineData.length]);

  const handlePointClick = (index) => {
    setCurrentIndex(index);
    // Reset the interval when manually changing slides
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % timelineData.length);
      }, SLIDE_DURATION);
    }
  };

  const currentData = timelineData[currentIndex];

  return (
    <div className="min-h-screen items-center justify-center hidden lg:flex ">
      <div className=" w-full ">
        {/* Header */}
        <div className="mb-16 custom-container mx-auto">
          <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
            our story
          </Typography>
          <Typography variant="h2-m">
            Building Wholesale Success Since 1976
          </Typography>
        </div>

        {/* Content Area */}
        <div className="flex flex-col lg:flex-row justify-between gap-[97px] items-center mb-20 min-h-[350px] px-[80px] xl:px-[300px]">
          <div
            key={`content-${currentIndex}`}
            className="w-[60%] animate-fadeIn  "
          >
            <Typography variant="body-m">{currentData.year}</Typography>
            <Typography variant="h3">{currentData.title}</Typography>
            <Typography variant="body-m">{currentData.description}</Typography>
          </div>
          {currentData.image ? (
            <div
              key={`image-${currentIndex}`}
              className="w-[30%] animate-fadeInDelay"
            >
              <img
                src={currentData.image}
                alt={currentData.title}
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
          <div className="absolute top-[12%] left-0 right-0 h-[2px] bg-gray-200 -translate-y-1/2 z-0 " />

          {/* Progress Line */}
          <div
            className="absolute top-[12%] left-0 h-[3px] bg-[#6D52AD] -translate-y-1/2 z-10 transition-all duration-500 ease-in-out"
            style={{ width: getProgressWidth() }}
          />

          {/* Timeline Points */}
          {timelineData.map((item, index) => (
            <button
              key={index}
              onClick={() => handlePointClick(index)}
              className="relative z-20 text-center cursor-pointer group transition-all duration-300 h-20"
            >
              <div
                className={`
                mx-auto mb-3 rounded-full transition-all duration-300
                ${
                  index === currentIndex
                    ? "w-4 h-4 bg-[#E3D8FF] border-4 border-[#6D52AD]"
                    : index < currentIndex
                    ? "w-4 h-4 bg-[#E3D8FF] border-4 border-[#6D52AD]"
                    : "w-3 h-3 bg-[#E3D8FF]"
                }
              `}
              />

              <Typography
                variant="body-s"
                className={` transition-colors duration-300 font-semibold font-inter ${
                  index === currentIndex ? "text-violet-40" : "text-gray-400"
                }`}
              >
                {item.year}
              </Typography>

              <div
                className={`text-xs max-w-[100px] leading-tight transition-colors duration-300 h-6 ${
                  index === currentIndex ? "text-grey-60" : " text-violet-10"
                }`}
              >
                {item.title.length > 20
                  ? `${item.title.substring(0, 20)}...`
                  : item.title}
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
