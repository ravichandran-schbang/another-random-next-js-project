"use client";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { FadeInReveal, SplitTextReveal, WordReveal } from "../ScrollReveal";
import Typography from "../typography";
import { gsap } from "gsap";
import Button from "../ui/buttonAnimation";
import clsx from "clsx";
import Image from "next/image";
// / Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
// Import Swiper type
import type { Swiper as SwiperType } from "swiper";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// import ButtonLine from "@/app/components/ui/buttonLine";
import Link from "next/link";

interface RetailerCaseStudyProps {
  id: number;
  title: string;
  sub_title_one: string;
  sub_title_two?: string | null;
  section_cta: { id: number; title: string; link: string };
  success_stories: {
    documentId: string;
    id: number;
    title: string;
    slug?: string;
    cta_title: string;
    description: string;
    media_desktop: {
      id: number;
      documentId: string;
      url: string;
      alternativeText: string | null;
      mime: string;
      ext: string;
      isUrlSigned: boolean;
    };
    media_mobile: {
      documentId: string;
      url: string;
      alternativeText: string | null;
      mime: string;
      ext: string;
      isUrlSigned: boolean;
    };
  }[];
  darkBG?: boolean;
}

export default function RetailerCaseStudyStories({
  data,
}: {
  data: RetailerCaseStudyProps;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const swiperRef = useRef<SwiperType | null>(null);
  const isAnimatingRef = useRef(false);
  const componentMountedRef = useRef(false);

  // Memoize stories to prevent dependency changes
  const stories = useMemo(
    () => data?.success_stories || [],
    [data?.success_stories]
  );

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    contentRefs.current = contentRefs.current.slice(0, stories.length);
    componentMountedRef.current = true;

    return () => {
      componentMountedRef.current = false;
    };
  }, [stories.length]);

  const animateContent = useCallback((index: number, isActive: boolean) => {
    const contentEl = contentRefs.current[index];
    if (!contentEl) return;

    if (isActive) {
      isAnimatingRef.current = true;

      gsap.set(contentEl, {
        opacity: 1,
        width: "auto",
        overflow: "visible",
        display: "block",
      });
    }
  }, []);

  // Clear interval helper
  const clearAutoplay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Start autoplay helper
  const startAutoplay = useCallback(() => {
    clearAutoplay();

    intervalRef.current = setInterval(() => {
      if (!isAnimatingRef.current && componentMountedRef.current) {
        setActiveIndex((prevIndex) => {
          const newIndex = (prevIndex + 1) % stories.length;
          return newIndex;
        });
      }
    }, 5000);
  }, [stories.length, clearAutoplay]);

  // Desktop autoplay effect with proper cleanup
  useEffect(() => {
    if (isMobile) {
      clearAutoplay();
      return;
    }

    // Small delay to ensure component is fully mounted
    const timeoutId = setTimeout(() => {
      startAutoplay();
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      clearAutoplay();
    };
  }, [isMobile, startAutoplay, clearAutoplay]);

  // Handle active index change for desktop with proper animation queue
  useEffect(() => {
    if (isMobile) return;

    // Ensure previous animations are completed before starting new ones
    stories.forEach((_, index: number) => {
      animateContent(index, index === activeIndex);
    });
  }, [activeIndex, stories, isMobile, animateContent]);

  // Intersection Observer for viewport detection
  useEffect(() => {
    if (isMobile) return;
  }, [isMobile, startAutoplay, clearAutoplay]);

  // Return null or loading state if no stories
  if (!stories.length) {
    return null;
  }

  return (
    <div className="w-full">
      <div className="mb-8 md:px-0">
        {/* Header */}
        <SplitTextReveal splitType="words" stagger={0.05}>
          <Typography
            variant="h2-s"
            className={clsx(
              `mb-2 `,
              data.darkBG ? "text-[var(--color-grey-5)]" : ""
            )}
          >
            {data?.title || "SUCCESS STORIES"}
          </Typography>
        </SplitTextReveal>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <WordReveal stagger={0.1} duration={0.6}>
            <Typography
              variant="h2-m"
              className={clsx(
                `md:w-[70%] `,
                data.darkBG ? "text-[var(--color-grey-5)]" : ""
              )}
            >
              {data?.sub_title_one ||
                "See How Retailers Grow With DMART Retailer Club"}
            </Typography>
          </WordReveal>

          <div className="hidden md:flex">
            <FadeInReveal>
              <Button
                darkBGText={data.darkBG}
                title={data?.section_cta?.title || "Learn About The Club"}
              />
            </FadeInReveal>
          </div>
        </div>
      </div>

      {/* Mobile Swiper */}
      {isMobile ? (
        <div className="mobile-slider-container">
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
            {stories.map((story: any, index: number) => (
              <SwiperSlide key={story.id || index}>
                <div
                  className={`relative rounded-2xl overflow-hidden bg-white transition-all duration-300 ${
                    index === activeIndex ? "" : "opacity-60"
                  }`}
                >
                  <div className="relative h-[420px]">
                    {/* Background Image */}
                    <Image
                      src={
                        story.media_mobile?.url ||
                        story.media_desktop?.url ||
                        ""
                      }
                      alt={
                        story.media_mobile?.alternativeText ||
                        story.title ||
                        "Success Story"
                      }
                      className="absolute inset-0 w-full h-full object-cover"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 md:p-6 p-4 text-white">
                      {story.slug ? (
                        <Link href={story.slug} target="_blank">
                          <div
                            className={clsx(data?.sub_title_two ? "mb-2" : "")}
                          >
                            <Typography variant="body-s" className="">
                              {data?.sub_title_two || ""}
                            </Typography>
                          </div>
                          <div
                            className={
                              story.title
                                ? "md:mb-3 mb-2 flex items-center gap-1"
                                : ""
                            }
                          >
                            <Typography variant="body-xl">
                              {story.title}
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

                          <Typography variant="body-m" className="text-grey-5">
                            {story.description}
                          </Typography>
                        </Link>
                      ) : (
                        <div>
                          <div className="mb-2">
                            <Typography variant="body-s">
                              {data?.sub_title_two || ""}
                            </Typography>
                          </div>
                          <Typography variant="body-xl" className="mb-3">
                            {story.title}
                          </Typography>
                          <Typography variant="body-m">
                            {story.description}
                          </Typography>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : (
        /* Desktop Cards Container */
        <div className="grid-cols-2 gap-6 hidden md:grid">
          {data.success_stories.map((item, index) => (
            <div key={"story" + index}>
              <Image
                src={item.media_desktop.url}
                alt={item.media_desktop.alternativeText || "Success Story"}
                height={623}
                width={384}
                className="w-full h-[384px] mb-4"
              />
              <div className="flex items-center gap-2 group cursor-pointer">
                <Typography variant="body-xl" className="text-grey-60">
                  {item.title || "SUCCESS STORIES"}
                </Typography>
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

              <Typography variant="body-m" className="mt-5 text-grey-40">
                {item.description ||
                  "With a renovated store and strong community ties, Tickford continues to grow its business using our Retail Club and Day 1 fascia."}
              </Typography>
            </div>
          ))}
        </div>
      )}

      {/* Mobile CTA */}
      <div className="md:hidden mt-8 text-left">
        <Button
          darkBGText={data.darkBG}
          title={
            data?.section_cta?.title.toUpperCase() || "LEARN ABOUT THE CLUB"
          }
        ></Button>
      </div>
    </div>
  );
}
