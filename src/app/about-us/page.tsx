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
      </div>

      <div className="custom-container mx-auto my-[80px] lg:my-[120px]">
        <CustomerFirst />
      </div>

      <div className="custom-container mx-auto my-[80px] lg:my-[120px]">
        <OurLeadership />
      </div>
      <div className=" my-[80px] lg:my-[120px]">
        <OurValues />
      </div>

      <div className="custom-container mx-auto lg:my-[120px]">
        <PeopleCommunity />
      </div>

      <div className="custom-container mx-auto my-[80px] lg:my-[120px]">
        <InsightReport />
      </div>
    </div>
  );
}
