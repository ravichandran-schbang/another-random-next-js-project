"use client";
import React from "react";
import Typography from "../typography";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

interface OurValuesProps {
  id: number;
  title: string;
  sub_title: string;
  section_cards: {
    title: string;
    description: string;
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
    logo: {
      url: string;
      alternativeText: string | null;
      mime: string;
    };
  }[];
}

export default function OurValues({ data }: { data: OurValuesProps }) {
  const { title, sub_title, section_cards } = data;

  return (
    <div className="w-full">
      <div className="mb-[24px] lg:mb-[56px] custom-container mx-auto">
        {title && (
          <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
            {title}
          </Typography>
        )}
        {sub_title && <Typography variant="h2-m">{sub_title}</Typography>}
      </div>

      {/* Mobile: Swiper */}
      {section_cards?.length > 0 && (
        <div className="block lg:hidden ml-5">
          <Swiper
            modules={[Pagination]}
            spaceBetween={10}
            slidesPerView={1.3}
            loop
            pagination={{
              clickable: true,
            }}
            id="ourvalue"
          >
            {section_cards?.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="flex gap-4">
                  {item?.logo?.url && (
                    <Image
                      src={item?.logo?.url}
                      width={64}
                      height={64}
                      alt={item?.logo?.alternativeText || "icon"}
                      className="w-[40px] h-[40px] lg:w-[64px] lg:h-[64px]"
                    />
                  )}
                  <div>
                    {item?.title && (
                      <Typography
                        variant="body-xl"
                        className="lg:my-2 !font-medium"
                      >
                        {item.title}
                      </Typography>
                    )}
                    {item?.description && (
                      <Typography variant="body-l">
                        {item.description}
                      </Typography>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {/* Desktop: Grid */}
      <div className="hidden lg:grid grid-cols-3 gap-[30px] lg:gap-[56px] mt-8 custom-container mx-auto">
        {section_cards?.map((item, index) => (
          <div key={"second" + index}>
            {item?.logo?.url && (
              <Image
                src={item?.logo?.url}
                width={64}
                height={64}
                alt={item?.logo?.alternativeText || "icon"}
                className="w-[64px] h-[64px]"
              />
            )}
            {item?.title && (
              <Typography variant="body-xl" className="my-2 !font-medium">
                {item.title}
              </Typography>
            )}
            {item?.description && (
              <Typography variant="body-l">{item.description}</Typography>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
