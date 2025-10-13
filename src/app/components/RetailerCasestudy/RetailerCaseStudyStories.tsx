"use client";
import React, { useRef, useState } from "react";
import { FadeInReveal, SplitTextReveal, WordReveal } from "../ScrollReveal";
import Typography from "../typography";
import Button from "../ui/buttonAnimation";
import clsx from "clsx";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";
import { CaseStudyInnerProps } from "@/types/case-study.type";

export default function RetailerCaseStudyStories({
  data,
}: CaseStudyInnerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="w-full">
      <div className="mb-8 md:px-0">
        {/* Header */}
        {data?.section_three?.title && (
          <SplitTextReveal splitType="words" stagger={0.05}>
            <Typography variant="h2-s" className={clsx(`mb-2 `)}>
              {data?.section_three?.title}
            </Typography>
          </SplitTextReveal>
        )}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {data?.section_three?.sub_title_one && (
            <WordReveal stagger={0.1} duration={0.6}>
              <Typography variant="h2-m" className={clsx(`md:w-[70%] `)}>
                {data?.section_three?.sub_title_one}
              </Typography>
            </WordReveal>
          )}

          {data?.section_three?.section_cta?.title && (
            <div className="hidden md:flex">
              <FadeInReveal>
                <Button
                  title={
                    data?.section_three?.section_cta?.title ||
                    "Learn About The Club"
                  }
                  href={data?.section_three?.section_cta?.link}
                />
              </FadeInReveal>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Swiper */}
      {data?.related_case_studies?.length > 0 && (
        <div className="mobile-slider-container block md:hidden">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Autoplay, Pagination]}
            spaceBetween={16}
            slidesPerView={1.2}
            centeredSlides={false}
            speed={1800}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            className="pb-12"
          >
            {data?.related_case_studies?.map((story: any, index: number) => (
              <SwiperSlide key={story.id || index}>
                <div
                  className={`relative rounded-2xl overflow-hidden bg-white transition-all duration-300 ${
                    index === activeIndex ? "" : "opacity-60"
                  }`}
                >
                  <div className="relative h-[420px]">
                    {/* Background Image */}
                    <Image
                      src={story?.section_one?.section_media_mobile?.url}
                      alt={
                        story?.section_one?.section_media_mobile
                          ?.alternativeText || "Success Story"
                      }
                      className="absolute inset-0 w-full h-full object-cover"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 md:p-6 p-4 text-white">
                      {story?.slug ? (
                        <Link href={story.slug} target="_blank">
                          <div
                            className={
                              story?.title
                                ? "md:mb-3 mb-2 flex items-center gap-1"
                                : ""
                            }
                          >
                            <Typography variant="body-xl">
                              {story?.title}
                            </Typography>
                            <div className="md:hidden">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                              >
                                <path
                                  d="M6 18L18 6"
                                  stroke="#F8F8F8"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M8.25 6H18V15.75"
                                  stroke="#F8F8F8"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          </div>

                          {story?.short_description && (
                            <Typography
                              variant="body-m"
                              className="text-grey-5"
                            >
                              {story?.short_description}
                            </Typography>
                          )}
                        </Link>
                      ) : (
                        <div>
                          {story?.title && (
                            <Typography variant="body-xl" className="mb-3">
                              {story.title}
                            </Typography>
                          )}

                          {story?.short_description && (
                            <Typography variant="body-m">
                              {story.short_description}
                            </Typography>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {/* Desktop Cards Container */}
      {data?.related_case_studies?.length > 0 && (
        <div className="grid-cols-2 gap-6 hidden md:grid">
          {data.related_case_studies.map(
            (item, index) =>
              item?.slug && (
                <Link href={item?.slug} key={"story" + index}>
                  {item?.section_one?.section_media_desktop?.url && (
                    <Image
                      src={item?.section_one?.section_media_desktop?.url}
                      alt={
                        item?.section_one?.section_media_desktop
                          ?.alternativeText || "Success Story"
                      }
                      height={623}
                      width={384}
                      className="w-full h-[384px] mb-4 rounded-3xl"
                    />
                  )}

                  <div className="flex items-center gap-2 group cursor-pointer">
                    {item?.title && (
                      <Typography variant="body-xl" className="text-grey-60">
                        {item?.title}
                      </Typography>
                    )}
                    <div className=" w-[20px] h-[24px] cursor-pointer bg-red overflow-hidden">
                      <svg
                        className="transition-transform duration-300 group-hover:-translate-y-full group-hover:translate-x-full"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M6 18L18 6"
                          stroke="#404040"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M8.25 6H18V15.75"
                          stroke="#404040"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <svg
                        className="transition-transform duration-300 -translate-x-[90%] translate-y-full group-hover:-translate-y-[92%] group-hover:translate-x-[0]"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M6 18L18 6"
                          stroke="#404040"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M8.25 6H18V15.75"
                          stroke="#404040"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {item?.short_description && (
                    <Typography variant="body-m" className="mt-5 text-grey-40">
                      {item?.short_description}
                    </Typography>
                  )}
                </Link>
              )
          )}
        </div>
      )}

      {/* Mobile CTA */}
      {data?.section_three.section_cta?.title && (
        <div className="md:hidden mt-8 text-left">
          <Button
            title={
              data?.section_three.section_cta?.title.toUpperCase() ||
              "LEARN ABOUT THE CLUB"
            }
            href={data?.section_three.section_cta?.link}
          />
        </div>
      )}
    </div>
  );
}
