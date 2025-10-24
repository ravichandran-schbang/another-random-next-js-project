"use client";
import React from "react";
import Typography from "../typography";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const TimelineSwiperWithProgress = () => {
  const timelineData = [
    {
      year: "1976",
      title: "The Beginning",
      description:
        "Three brothers, KR, SR and JR Dhamecha, turned a vision into Dhamecha Cash & Carry.",
      image: "/images/DhamechaBuilding.png",
    },
    {
      year: "1980",
      title: "A Bigger New Beginning",
      description:
        "Expansion into new markets and establishing our presence as a trusted wholesale partner.",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    },
    {
      year: "1980",
      title: "A Bigger New Beginning",
      description:
        "Expansion into new markets and establishing our presence as a trusted wholesale partner.",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    },
    {
      year: "1980",
      title: "A Bigger New Beginning",
      description:
        "Expansion into new markets and establishing our presence as a trusted wholesale partner.",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    },
    // Add the rest of your slides here...
  ];

  const autoplayDelay = 4000;

  return (
    <div className="w-full max-w-[900px] mx-auto ">
      {/* Header */}
      <div className="mb-6">
        <Typography
          variant="h2-s"
          className="text-grey-60 tracking-[1.96px] uppercase"
        >
          Our Story
        </Typography>
        <Typography variant="h2-m" className="mt-2">
          Building Wholesale Success Since 1976
        </Typography>
      </div>

      {/* Swiper */}
      <Swiper
        modules={[Pagination, Autoplay]}
        autoplay={{ delay: autoplayDelay, disableOnInteraction: false }}
        spaceBetween={20}
        loop
        slidesPerView={1.3}
        pagination={{ type: "progressbar" }}
        className="timeline-swiper"
        id="timelineMobile"
      >
        {timelineData.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="overflow-hidden flex flex-col text-left transition-transform duration-300 hover:scale-[1.02]">
              {/* Image */}
              <div className="w-full h-[280px] relative">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full rounded-2xl object-cover h-full"
                  />
                ) : (
                  <Image
                    src="/images/DefaultImage.png"
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                )}
              </div>

              {/* Text */}
              <div className=" mt-[56px]">
                <Typography variant="body-m" className="text-grey-50 mb-1">
                  {item.year}
                </Typography>
                <Typography variant="h3" className="mb-3">
                  {item.title}
                </Typography>
                <Typography variant="body-m" className="text-grey-70">
                  {item.description}
                </Typography>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Swiper progress bar styling */}
        <style jsx>{`
          :global(.swiper-pagination-progressbar) {
            background-color: #e5e5e5;
            height: 4px;
            border-radius: 2px;
            overflow: hidden;
          }
          :global(.swiper-pagination-progressbar-fill) {
            background-color: #6d52ad;
          }
        `}</style>
      </Swiper>
    </div>
  );
};

export default TimelineSwiperWithProgress;
