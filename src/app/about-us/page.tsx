import React from "react";
import Banner from "../components/Banner";
import { getDataBySlug } from "@/utils/page.fetch";
import TextAnimation from "../components/AboutUs/TextAnimation";
import PeopleCommunity from "../components/AboutUs/PeopleCommunity";
import OurValues from "../components/AboutUs/OurValues";
import InsightReport from "../components/AboutUs/InsightReport";
import OurLeadership from "../components/AboutUs/OurLeadership";
import TimelineSlider from "../components/AboutUs/Timeline";
import CustomerFirst from "../components/AboutUs/CustomerFirst";
import DownloadAppImage from "../components/downloadAppImage";
import TimelineSwiperWithProgress from "../components/AboutUs/TimelineMobile";
import Messager from "../components/AboutUs/Messager";
import CustomerFirstMobile from "../components/AboutUs/CustomerFirstMobile";

export async function generateMetadata() {
  const data = await getDataBySlug('/page/by-slug/about-us', true);
  const siteURL = 'https://dhamecha-api.letschbang.com';
  const metaTitle = data?.metaTitle;
  const metaDescription = data?.metaDescription;

  const seoStructuredObject = {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: data?.canonicalURL || `${siteURL}/about-us`
    },
    keywords: data?.keywords ? [data.keywords] : '',
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${siteURL}/about-us`,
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
  const data = await getDataBySlug("/page/by-slug/about-us");

  const {
    section_one,
    section_two,
    section_three,
    section_four,
    section_five,
    section_six,
    section_seven,
    section_eight,
    section_nine,
  } = data;

  return (
    <div className=" min-h-screen mt-[105px] lg:mt-[125px]">
      {section_one && (
        <div className="w-full px-[0px] md:px-[40px] mx-auto lg:!pt-[15px] !pb-[40px] lg:!pb-[60px]">
          <Banner data={section_one} heroBanner={true} centerVariantDesc="!hidden" />
        </div>
      )}

      {section_one?.description && (
        <div className="custom-container mx-auto !py-[40px] lg:!py-[60px]">
          <TextAnimation data={section_one.description} />
        </div>
      )}

      {section_two && (
        <div className="!py-[40px] lg:!py-[60px]">
          <TimelineSlider data={section_two} />

          <div className="block lg:hidden custom-container mx-auto">
            <TimelineSwiperWithProgress data={section_two} />
          </div>
        </div>
      )}

      {section_three && (
        <div className="custom-container mx-auto !py-[40px] lg:!py-[60px]">
          <OurLeadership data={section_three} />
        </div>
      )}

      {section_four && (
        <div className="custom-container mx-auto !py-[40px] lg:!py-[60px]">
          <Messager data={section_four} />
        </div>
      )}

      {section_five && (
        <div className="!py-[40px] lg:!py-[60px]">
          <OurValues data={section_five} />
        </div>
      )}

      {section_six && (
        <div className="custom-container mx-auto !py-[40px] lg:!pt-[60px]">
          <div className="hidden md:block">
            <CustomerFirst data={section_six} />
          </div>

          <div className="block md:hidden">
            <CustomerFirstMobile data={section_six} />
          </div>
        </div>
      )}

      {section_seven && (
        <div className="custom-container mx-auto !py-[40px] lg:!pt-[0px]">
          <PeopleCommunity data={section_seven} />
        </div>
      )}

      {section_eight && (
        <div className="custom-container mx-auto !py-[40px] lg:!py-[60px]">
          <InsightReport data={section_eight} />
        </div>
      )}

      {/* Download App Section */}
      {section_nine && (
        <div className="!pt-[40px] lg:!pt-[60px]">
          <DownloadAppImage data={section_nine} />
        </div>
      )}
    </div>
  );
}
