import Banner from "@/app/components/Banner";
// import DownloadAppImage from "@/app/components/downloadAppImage";
import DemartClubMmember from "@/app/components/RetailerCasestudy/DemartClubMmember";
import RetailerCaseStudyStories from "@/app/components/RetailerCasestudy/RetailerCaseStudyStories";
import { FadeInReveal } from "@/app/components/ScrollReveal";
import { getCaseStudyInnerData } from "@/utils/caseStudyInner.fetch";
import React from "react";

type PageProps = {
  params: Promise<{ "retailer-casestudy": string }>;
};

export default async function RetailerCaseStudy({ params }: PageProps) {
  const { "retailer-casestudy": retailerCasestudy } = await params;
  const data = await getCaseStudyInnerData(
    `/case-study/by-slug/${retailerCasestudy}`
  );

  const { section_two, section_four } = data;

  return (
    <div className="mt-[105px] lg:mt-[120px]">
      <div className="custom-container mx-auto !pt-[20px] lg:!pt-[40px] !pb-[20px] lg:!pb-[40px]">
        <DemartClubMmember data={data} />
      </div>

      {section_two && (
        <div className="w-full px-[20px] md:px-[40px] mx-auto !pt-[60px] lg:pt-[20px] !pb-[40px] !lg:pb-[60px]">
          {/* Video Banner Section */}
          <FadeInReveal>
            <Banner data={section_two} heroBanner={false} />
          </FadeInReveal>
        </div>
      )}

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Success Stories Section */}
        <FadeInReveal>
          <RetailerCaseStudyStories data={data} />
        </FadeInReveal>
      </div>

      {section_four && (
        <div className=" !pt-[40px] lg:!pt-[60px]">
          {/* Download App Section */}
          <FadeInReveal>
            <DownloadAppImage data={section_four} />
          </FadeInReveal>
        </div>
      )}
    </div>
  );
}
