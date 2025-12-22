import React from "react";
import CaseStudyCards from "../components/CaseStudy/CaseStudyCards";
import { FadeInReveal } from "../components/ScrollReveal";
import DownloadAppImage from "../components/downloadAppImage";
import Banner from "../components/Banner";
import { getDataBySlug } from "@/utils/page.fetch";

export async function generateMetadata() {
  const data = await getDataBySlug('/page/by-slug/case-study-listing', true);
  const siteURL = 'https://dhamecha-api.letschbang.com';
  const metaTitle = data?.metaTitle;
  const metaDescription = data?.metaDescription;

  const seoStructuredObject = {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: data?.canonicalURL || `${siteURL}/case-study`
    },
    keywords: data?.keywords ? [data.keywords] : '',
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${siteURL}/case-study`,
      siteName: 'Dhamecha',
      images: [
        {
          url: data?.metaImage?.data?.attributes?.url || `${siteURL}/Dhamechalogo.png`,
          width: 500,
          height: 300
        }
      ],
      locale: 'en_US',
      type: 'website'
    }
  }
  return seoStructuredObject;

}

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
