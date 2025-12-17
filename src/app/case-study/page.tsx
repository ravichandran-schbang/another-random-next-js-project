import React from "react";
import CaseStudyCards from "../components/CaseStudy/CaseStudyCards";
import { FadeInReveal } from "../components/ScrollReveal";
import DownloadAppImage from "../components/downloadAppImage";
import Banner from "../components/Banner";
import { getDataBySlug } from "@/utils/page.fetch";

export default async function page() {
  const data = await getDataBySlug("/page/by-slug/case-study-listing");
  const { section_one, section_two, section_three } = data;

  return (
    <>
      <div className="custom-container mx-auto mt-[105px] lg:mt-[125px]">
        {section_one && (
          <FadeInReveal>
            <CaseStudyCards data={section_one} />
          </FadeInReveal>
        )}

        {section_two && (
          <div className="pb-[80px] md:pb-[100px]">
            <FadeInReveal once={true} start="top bottom">
              <Banner data={section_two} heroBanner={false} roundedEdge={true} />
            </FadeInReveal>
          </div>
        )}
      </div>

      {section_three && (
        <div >
          <FadeInReveal once={true} start="top bottom">
            <DownloadAppImage data={section_three} />
          </FadeInReveal>
        </div>
      )}
    </>
  );
}
