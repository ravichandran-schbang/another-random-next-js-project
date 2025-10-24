"use client";
import React, { useState, useEffect, useRef } from "react";
import Typography from "../typography";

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
        "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600&h=400&fit=crop",
    },
    {
      year: "1980s",
      title: "A Bigger New Beginning",
      description:
        "Expansion into new markets and establishing our presence as a trusted wholesale partner.",
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc61?w=600&h=400&fit=crop",
    },
    {
      year: "1990s",
      title: "Our Expansion Story",
      description:
        "Opening multiple locations and diversifying our product range to serve growing customer needs.",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    },
    {
      year: "2000s",
      title: "Years of Innovation",
      description:
        "Implementing cutting-edge technology and modernizing our supply chain operations.",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    },
    {
      year: "2010s",
      title: "Digital Transformation",
      description:
        "Embracing e-commerce and digital solutions to better serve our customers in the modern age.",
      image:
        "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&h=400&fit=crop",
    },
    {
      year: "2020s",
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
    <div className="min-h-screen  flex items-center justify-center ">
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
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-20 min-h-[350px]  mx-[200px]">
          <div
            key={`content-${currentIndex}`}
            className="flex-1 animate-fadeIn w-full "
          >
            <div className="text-indigo-600 text-lg font-semibold mb-4">
              {currentData.year}
            </div>
            <h2 className="text-3xl lg:text-4xl text-gray-900 font-semibold mb-5">
              {currentData.title}
            </h2>
            <p className="text-gray-500 text-base lg:text-lg leading-relaxed max-w-lg">
              {currentData.description}
            </p>
          </div>

          <div
            key={`image-${currentIndex}`}
            className="flex-1 animate-fadeInDelay"
          >
            <img
              src={currentData.image}
              alt={currentData.title}
              className="w-full h-72 object-cover rounded-2xl shadow-xl"
            />
          </div>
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

              <div
                className={`text-sm font-semibold mb-1 transition-colors duration-300 ${
                  index === currentIndex ? "text-indigo-600" : "text-gray-400"
                }`}
              >
                {item.year}
              </div>

              <div
                className={`text-xs max-w-[100px] leading-tight transition-colors duration-300 h-6 ${
                  index === currentIndex ? "text-gray-600" : "text-gray-400"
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
