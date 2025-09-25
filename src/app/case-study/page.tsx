import React from "react";
import CaseStudyCards from "../components/CaseStudy/CaseStudyCards";
import { FadeInReveal } from "../components/ScrollReveal";
import DownloadAppImage from "../components/downloadAppImage";
import Banner from "../components/Banner";

export default function page() {
  const pageData = {
    section_one: {
      id: 7,
      description:
        "A retail club that puts your business first. With member-only discounts, exclusive deals, and tools to help you sell more, DMART is designed to support your growth every step of the way.",
      title:
        "Level up with <i>DMART:</i></br><i> Built for retailers to thrive </i> ",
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
        url: "../images/downloadBg.png",
        alternativeText: null,
        mime: "image/png",
        ext: ".png",
        isUrlSigned: false,
      },
      section_media_mobile: {
        id: 2,
        documentId: "h8nbr9rssy53gab069bx516t",
        url: "../images/downloadBg.png",
        alternativeText: null,
        mime: "image/png",
        ext: ".png",
        isUrlSigned: false,
      },
    },
  };

  return (
    <>
      <div className="custom-container mx-auto mt-[105px] lg:mt-[120px]">
        <FadeInReveal>
          <CaseStudyCards />
        </FadeInReveal>

        <div className="pb-[80px] md:pb-[100px]">
          <FadeInReveal>
            <Banner data={pageData?.section_one} className="bg-violet-100" />
          </FadeInReveal>
        </div>
      </div>

      <div>
        <FadeInReveal>
          <DownloadAppImage />
        </FadeInReveal>
      </div>
    </>
  );
}
