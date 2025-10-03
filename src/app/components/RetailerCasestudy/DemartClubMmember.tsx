"use client";
import React, { useRef, useState, useEffect } from "react";
import Typography from "../typography";
import Image from "next/image";
import { gsap } from "gsap";
import Link from "next/link";

const pageData = {
  title: "Demat Club Member",
  tabsName: [
    "About the Store",
    "Challenges Faced",
    "How Dhamecha Helped",
    "Marketing",
    "Final Word from Pravin",
  ],
  tableContent: [
    {
      title: "About the Store",
      description:
        "Pravin Food and Wine Supermarket is based on Westcombe Hill in Blackheath, South East London, which is a bustling, close-knit area home to many independent shops, cafés, and restaurants. Pravin has owned and run the store for several years, building strong loyalty and trust within the local community. Well known and well respected, he runs his store with care, presenting products clearly by category with transparent pricing that keeps shoppers coming back.",
    },

    {
      title: "Challenges Faced",
      description: `In a highly competitive area, Pravin’s store was surrounded by other convenience stores and supermarkets competing for the same customers.
      <br><br/> “If you do not have additional promotions and activity in the store, it does affect the business, as consumers are always looking for good deals.” <br></br>The biggest hurdle was driving footfall, getting people through the door, while maintaining healthy margins. 

Recognising the need for change, he decided it was the perfect moment to upgrade his store with Dhamecha’s support.`,
    },

    {
      title: "How Dhamecha Helped",
      description:
        "Dhamecha’s expert team worked closely with Pravin to redesign and refurbish his store, creating a fresh, modern look that would attract more customers. The refurbishment included new shelving, lighting, and signage, all designed to enhance the shopping experience. Dhamecha also provided training for Pravin and his staff on effective merchandising techniques and customer service, ensuring they could make the most of the new store layout.",
    },
    {
      title: "Marketing",
      description:
        "To further boost footfall, Dhamecha implemented a targeted marketing campaign, including local advertising and social media promotions. They also introduced a loyalty program to reward repeat customers and encourage word-of-mouth referrals.",
    },
    {
      title: "Final Word from Pravin",
      description:
        "“Since the refurbishment and marketing efforts, I have seen a significant increase in footfall and sales. The store looks fantastic, and customers have commented on how much they like the new layout and design. I am very grateful to Dhamecha for their support and expertise throughout this process.”",
    },
  ],
  socialIcons: [
    {
      id: 1,
      icon: "/images/icons/facebook.svg",
      link: "#",
    },
    {
      id: 1,
      icon: "/images/icons/linkdin.svg",
      link: "#",
    },
    {
      id: 1,
      icon: "/images/icons/twitter.svg",
      link: "#",
    },
    {
      id: 1,
      icon: "/images/icons/Link.svg",
      link: "#",
    },
  ],
};

export default function DemartClubMmember() {
  const [activeIndex, setActiveIndex] = useState(0);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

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

  const HEADER_HEIGHT = 110;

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
          <Image
            src="/images/icons/SealCheck.svg"
            width={24}
            height={24}
            alt=""
          />
          <Typography variant="stat-label" className="font-bold text-violet-80">
            Demat Club Member
          </Typography>
        </div>

        <Typography
          variant="h3"
          className="text-3xl font-bold text-foreground mb-2"
        >
          Pravin Food and Wine Supermarket
        </Typography>

        <Typography
          variant="body-m"
          className="mt-2 lg:mt-4 text-grey-60 mb-6 lg:mb-0"
        >
          Our customer since November 2012, and joined DMART in October 2018, at
          the Barking branch.
        </Typography>

        {/* Only Table of Contents sticky */}
        <div className="sticky top-32 mt-6 lg:block hidden">
          <div className="w-full px-6 py-6 bg-[#F3EDF8] rounded-2xl relative">
            <Typography variant="h2-s" className="capitalize text-grey-60 mb-6">
              Table of Contents
            </Typography>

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
              <div className="flex flex-col pl-4 space-y-4">
                {pageData.tabsName.map((tab, index) => (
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
            </div>
            <div>
              <Typography
                variant="h2-s"
                className="capitalize text-grey-60 mt-[40px]"
              >
                share
              </Typography>
            </div>
            <div>
              {pageData.socialIcons.map((item, index) => (
                <Link
                  href={item.link}
                  key={index}
                  className="inline-block mr-4 mt-4"
                >
                  <Image src={item.icon} width={24} height={24} alt="" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-[70%] flex flex-col gap-6 lg:gap-16">
        <Image
          src="/images/ss2.png"
          width={850}
          height={438}
          alt=""
          className="w-full h-[438px] object-cover rounded-2xl"
        />

        {pageData.tableContent.map((item, index) => (
          <div
            key={index}
            ref={(el) => {
              contentRefs.current[index] = el;
            }}
            className="scroll-mt-24"
          >
            <Typography
              variant="body-xl"
              className="font-bold font-worksans text-grey-black mb-2 lg:mb-4"
            >
              {item.title}
            </Typography>
            <div
              className="prose max-w-none text-grey-60 font-inter"
              dangerouslySetInnerHTML={{ __html: item.description }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
