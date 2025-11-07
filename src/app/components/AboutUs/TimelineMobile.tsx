"use client";
import React from "react";
import Typography from "../typography";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

interface TimelineSwiperWithProgressProps {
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

const TimelineSwiperWithProgress = ({
  data,
}: {
  data: TimelineSwiperWithProgressProps;
}) => {
  const { sub_title, section_cards, title } = data;

  const autoplayDelay = 4000;

  return (
    <div className="w-full max-w-[900px] mx-auto ">
      {/* Header */}
      <div className="mb-6">
        {title && (
          <Typography
            variant="h2-s"
            className="text-grey-60 tracking-[1.96px] uppercase"
          >
            {title}
          </Typography>
        )}
        {sub_title && (
          <Typography variant="h2-m" className="mt-2">
            {sub_title}
          </Typography>
        )}
      </div>

      {/* Swiper */}
      {section_cards?.length > 0 && (
        <Swiper
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: autoplayDelay, disableOnInteraction: false }}
          spaceBetween={20}
          slidesPerView={1.3}
          pagination={{ type: "progressbar" }}
          className="timeline-swiper"
          id="timelineMobile"
        >
          {section_cards?.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="overflow-hidden flex flex-col text-left transition-transform duration-300 hover:scale-[1.02]">
                {/* Image */}
                <div className="w-full h-[280px] relative">
                  {item?.media_mobile?.url ? (
                    <img
                      src={item.media_mobile.url}
                      alt={item.tilte}
                      className="w-full rounded-2xl object-cover h-full"
                    />
                  ) : (
                    <Image
                      src="/images/DefaultImage.png"
                      alt={item.tilte}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>

                {/* Text */}
                <div className=" mt-[56px]">
                  {item?.tilte && (
                    <Typography variant="body-m" className="text-grey-50 mb-1">
                      {item.tilte}
                    </Typography>
                  )}
                  {item?.sub_title && (
                    <Typography variant="h3" className="mb-[6px]">
                      {item.sub_title}
                    </Typography>
                  )}
                  {item?.description && (
                    <Typography
                      variant="body-m"
                      className="text-[#1E1E1E]"
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    ></Typography>
                  )}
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
      )}
    </div>
  );
};

export default TimelineSwiperWithProgress;
