import Banner from "@/app/components/Banner";
// import DownloadAppImage from "@/app/components/downloadAppImage";
import DemartClubMmember from "@/app/components/RetailerCasestudy/DemartClubMmember";
import RetailerCaseStudyStories from "@/app/components/RetailerCasestudy/RetailerCaseStudyStories";
import { FadeInReveal } from "@/app/components/ScrollReveal";
import React from "react";

export default function RetailerCaseStudy() {
  const pageData = {
    section_one: {
      id: 7,
      description:
        "A retail club that puts your business first. With member-only discounts, exclusive deals, and tools to help you sell more, DMART is designed to support your growth every step of the way.",
      title:
        "Level up with <i>DMART:</i></br> <i>Built for retailers to thrive </i> ",
      variant: "center",
      section_cta: {
        id: 21,
        title: "view club benefits",
        link: "/view-club-benefits",
      },
      background_type: "image",
      section_media_desktop: {
        id: 2,
        documentId: "h8nbr9rssy53gab069bx516t",
        url: "/images/casestudybackgroundbanner.png",
        alternativeText: null,
        mime: "image/png",
        ext: ".png",
        isUrlSigned: false,
      },
      section_media_mobile: {
        id: 2,
        documentId: "h8nbr9rssy53gab069bx516t",
        url: "/images/casestudybackgroundbanner.png",
        alternativeText: null,
        mime: "image/png",
        ext: ".png",
        isUrlSigned: false,
      },
    },
    section_three: {
      id: 7,
      title: "Success stories",
      sub_title_one: "Discover the Next Success Story with DMART",
      sub_title_two: null,
      section_cta: {
        id: 23,
        title: "view all stories",
        link: "#",
      },
      success_stories: [
        {
          id: 3,
          documentId: "vijmfl037v7xdixj9cxy4jaf",
          title: "Pravin Food & Wine",
          slug: "#",
          cta_title: "Read Full Story",
          description:
            "Pravin Supermarket has grown its store by staying proactive, joining our Retail Club, revamping its shopfront, and utilising in-store promotions to drive foot-fall in a highly competitive area.",
          media_desktop: {
            id: 2,
            documentId: "h8nbr9rssy53gab069bx516t",
            url: "/images/ss2.png",
            alternativeText: null,
            mime: "image/png",
            ext: ".png",
            isUrlSigned: false,
          },
          media_mobile: {
            id: 2,
            documentId: "h8nbr9rssy53gab069bx516t",
            url: "/images/ss2.png",
            alternativeText: null,
            mime: "image/png",
            ext: ".png",
            isUrlSigned: false,
          },
        },
        {
          id: 4,
          documentId: "vijmfl037v7xdixj9cxy4jaf",
          title: "Tickford Superstore",
          slug: "#",
          cta_title: "Read Full Story",
          description:
            "With a renovated store and strong community ties, Tickford continues to grow its business using our Retail Club and Day 1 fascia. ",
          media_desktop: {
            id: 3,
            documentId: "h8nbr9rssy53gab069bx516t",
            url: "/images/ss2.png",
            alternativeText: null,
            mime: "image/png",
            ext: ".png",
            isUrlSigned: false,
          },
          media_mobile: {
            id: 3,
            documentId: "h8nbr9rssy53gab069bx516t",
            url: "/images/ss2.png",
            alternativeText: null,
            mime: "image/png",
            ext: ".png",
            isUrlSigned: false,
          },
        },
      ],
    },
  };

  return (
    <div className="mt-[105px] lg:mt-[120px]">
      <div className="custom-container mx-auto !pt-[20px] lg:!pt-[40px] !pb-[20px] lg:!pb-[40px]">
        <DemartClubMmember />
      </div>

      <div className="w-full px-[20px] md:px-[40px] mx-auto !pt-[60px] lg:pt-[20px] !pb-[40px] !lg:pb-[60px]">
        {/* Video Banner Section */}
        <FadeInReveal>
          <Banner data={pageData.section_one} heroBanner={false} />
        </FadeInReveal>
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Success Stories Section */}
        <FadeInReveal>
          <RetailerCaseStudyStories data={pageData.section_three} />
        </FadeInReveal>
      </div>

      <div className=" !pt-[40px] lg:!pt-[60px]">
        {/* Download App Section */}
        {/* <FadeInReveal>
          <DownloadAppImage />
        </FadeInReveal> */}
      </div>
    </div>
  );
}
