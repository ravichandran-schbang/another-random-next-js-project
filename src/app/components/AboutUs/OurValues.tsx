"use client";
import React from "react";
import Typography from "../typography";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function OurValues() {
  const values = [
    {
      icon: "/images/icons/moon.svg",
      title: "We Act",
      desc: "We’ve built our business the way family businesses do, by stepping in, showing up, and doing what needs to be done. Our customers rely on ",
    },
    {
      icon: "/images/icons/misc.svg",
      title: "We Care",
      desc: "We take every effort seriously and ensure attention to detail in all we deliver, keeping the experience positive for everyone involved.",
    },
    {
      icon: "/images/icons/flower.svg",
      title: "We Grow",
      desc: "We constantly push for better, learning and evolving as we grow together with our customers and partners.",
    },
  ];

  return (
    <div className="w-full">
      <div className="mb-[24px] lg:mb-[56px] custom-container mx-auto">
        <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
          Our Values
        </Typography>
        <Typography variant="h2-m">what we stand for</Typography>
      </div>

      {/* Mobile: Swiper */}
      <div className="block md:hidden ml-5">
        <Swiper
          modules={[Pagination]}
          spaceBetween={30}
          slidesPerView={1.5}
          loop
          pagination={{
            clickable: true,
          }}
          id="ourvalue"
        >
          {values.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex gap-4">
                <Image
                  src={item.icon}
                  width={64}
                  height={64}
                  alt=""
                  className="w-[40px] h-[40px] md:w-[64px] md:h-[64px]"
                />
                <div>
                  <Typography
                    variant="body-xl"
                    className="md:my-2 !font-medium"
                  >
                    {item.title}
                  </Typography>
                  <Typography variant="body-l">{item.desc}</Typography>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop: Grid */}
      <div className="hidden md:grid grid-cols-3 gap-[56px] mt-8 custom-container mx-auto">
        {values.map((item, index) => (
          <div key={index}>
            <Image
              src={item.icon}
              width={64}
              height={64}
              alt=""
              className="w-[64px] h-[64px]"
            />
            <Typography variant="body-xl" className="my-2 !font-medium">
              {item.title}
            </Typography>
            <Typography variant="body-l">{item.desc}</Typography>
          </div>
        ))}
      </div>
    </div>
  );
}
