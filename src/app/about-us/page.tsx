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

export default async function page() {
  const data = await getDataBySlug("/page/by-slug/home");
  return (
    <div className=" min-h-screen mt-[105px] lg:mt-[140px]">
      <div className="custom-container mx-auto ">
        <Banner data={data.section_one} />
      </div>

      <div className="custom-container mx-auto my-[80px] lg:my-[120px]">
        <TextAnimation />
      </div>

      <div className="my-[80px] lg:my-[120px]">
        <TimelineSlider />

        <div className="block md:hidden custom-container mx-auto">
          <TimelineSwiperWithProgress />
        </div>
      </div>

      <div className="custom-container mx-auto my-[80px] lg:my-[120px]">
        <OurLeadership />
      </div>

      <div className=" my-[80px] lg:my-[120px]">
        <OurValues />
      </div>

      <div className="custom-container mx-auto my-[80px] lg:my-[0px]">
        <CustomerFirst />
      </div>

      <div className="custom-container mx-auto lg:mb-[80px]">
        <PeopleCommunity />
      </div>

      <div className="custom-container mx-auto my-[80px] lg:my-[120px]">
        <InsightReport />
      </div>

      {/* Download App Section */}

      <div>
        <DownloadAppImage data={data.section_nine} />
      </div>
    </div>
  );
}
