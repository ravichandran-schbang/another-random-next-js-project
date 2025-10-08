"use client";
import React, { useRef, useState, useEffect } from "react";
import Typography from "../typography";
import Image from "next/image";
import { gsap } from "gsap";
import Link from "next/link";
import { CaseStudyInnerProps } from "@/types/case-study.type";

export default function DemartClubMmember({ data }: CaseStudyInnerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const HEADER_HEIGHT = 110;

  // Animate highlight line
  useEffect(() => {
    if (lineRef.current && itemRefs.current[activeIndex]) {
      const target = itemRefs.current[activeIndex];
      const top = target?.offsetTop || 0;
      const height = target?.offsetHeight || 0;

      gsap.to(lineRef.current, {
        top,
        height,
        duration: 0.4,
        ease: "power3.out",
      });
    }
  }, [activeIndex]);

  // ScrollSpy: Highlight tab on scroll
  useEffect(() => {
    const handleScroll = () => {
      contentRefs.current.forEach((section, index) => {
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (
          rect.top <= HEADER_HEIGHT + 20 &&
          rect.bottom >= HEADER_HEIGHT + 20
        ) {
          setActiveIndex(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to section on tab click
  const scrollToSection = (index: number) => {
    const section = contentRefs.current[index];
    if (section) {
      window.scrollTo({
        top: section.offsetTop - HEADER_HEIGHT - 20, // 20px extra spacing
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full lg:flex justify-between ">
      {/* Sidebar */}
      <div className="w-full lg:w-[25%]">
        <div className="flex items-center gap-[7px] mb-2 lg:mb-4">
          {/* Desktop */}
          <Image
            src={"/images/icons/SealCheck.svg"}
            width={24}
            height={24}
            alt={"icon"}
          />

          {data?.member_of && (
            <Typography
              variant="stat-label"
              className="font-bold text-violet-80"
            >
              {data.member_of}
            </Typography>
          )}
        </div>

        {data?.title && (
          <Typography
            variant="h3"
            className="text-3xl font-bold text-foreground mb-2"
          >
            {data.title}{" "}
          </Typography>
        )}

        {data?.short_description && (
          <Typography
            variant="body-m"
            className="mt-2 lg:mt-4 text-grey-60 mb-6 lg:mb-0"
          >
            {data.short_description}
          </Typography>
        )}

        {/* Only Table of Contents sticky */}
        <div className="sticky top-32 mt-6 lg:block hidden">
          <div className="w-full px-6 py-6 bg-[#F3EDF8] rounded-2xl relative">
            {data?.content_table_title && (
              <Typography
                variant="h2-s"
                className="capitalize text-grey-60 mb-6"
              >
                {data.content_table_title}
              </Typography>
            )}

            <div className="relative flex">
              {/* Light Background Line */}
              <div className="absolute left-0 w-[1.5px] bg-violet-10 rounded h-full" />

              {/* Dark Active Line */}
              <div
                ref={lineRef}
                className="absolute left-0 w-[1.5px] bg-violet-80 rounded"
                style={{ top: 0, height: "20px" }}
              />

              {/* Tabs */}
              {data?.tableOfContents && (
                <div className="flex flex-col pl-4 space-y-4 font-inter">
                  {data.tableOfContents.map((tab, index) => (
                    <div
                      key={index}
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      onClick={() => scrollToSection(index)}
                      className={`cursor-pointer ${
                        activeIndex === index
                          ? "text-violet-80 font-bold"
                          : "text-violet-20"
                      }`}
                    >
                      {tab}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              {data?.share_title && (
                <Typography
                  variant="h2-s"
                  className="capitalize text-grey-60 mt-[40px]"
                >
                  {data.share_title}
                </Typography>
              )}
            </div>

            <div>
              {data?.social_fields?.map(
                (item, index) =>
                  item?.link && (
                    <Link
                      href={item?.link || "#"}
                      key={index}
                      target="_blank"
                      className="inline-block mr-4 mt-4"
                    >
                      <Image
                        src={item?.icon?.url}
                        width={24}
                        height={24}
                        alt={item?.icon?.alternativeText || "icon"}
                      />
                    </Link>
                  )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-[70%] flex flex-col gap-6 lg:gap-16">
        {/* Desktop */}
        {data?.section_one?.section_media_desktop?.url && (
          <Image
            src={data?.section_one?.section_media_desktop?.url}
            width={850}
            height={438}
            alt={
              data?.section_one?.section_media_desktop?.alternativeText ||
              "banner"
            }
            className="w-full h-[438px] object-cover rounded-2xl hidden md:block"
          />
        )}

        {/* Mobile */}
        {data?.section_one?.section_media_mobile?.url && (
          <Image
            src={data?.section_one?.section_media_mobile?.url}
            width={400}
            height={200}
            alt={
              data?.section_one?.section_media_mobile?.alternativeText ||
              "banner"
            }
            className="w-full h-[200px] object-cover rounded-2xl block md:hidden"
          />
        )}

        {data?.section_one?.content_sections.map((item, index) => (
          <div
            key={index}
            ref={(el) => {
              contentRefs.current[index] = el;
            }}
            className="scroll-mt-24"
          >
            {item?.title && (
              <Typography
                variant="body-xl"
                className="font-bold font-worksans text-grey-black mb-2 lg:mb-4"
              >
                {item.title}
              </Typography>
            )}

            {item?.description && (
              <div
                className="prose max-w-none text-grey-60 font-inter"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
