'use client';

import VideoBanner from "@/app/components/Home/Banner";
import CompanyDescription from "@/app/components/Home/companyDescription";
import CompanyStats from "@/app/components/Home/companyStats";
import DownloadAppImage from "@/app/components/Home/downloadAppImage";
import SingleImageSlider from "@/app/components/Home/singleImageSlider/singleImageSlider";
import SuccesStories from "@/app/components/Home/sucessStories";
import StoreLocator from "@/app/components/Home/storeLocator";
import LatestDeals from "@/app/components/Home/latestDeals";
import TradeCorners from "@/app/components/Home/tradeCorners";
import WholeSalesPartners from "@/app/components/Home/wholeSalePartners";
import { TypewriterReveal, FadeInReveal } from "./components/ScrollReveal";

export default function Home() {
  return (
    <div className="min-h-screen mt-[105px] lg:mt-[120px]">
      <div className="w-full px-[20px] md:px-[40px] mx-auto !pt-[20px] !pb-[40px] !lg:pb-[60px]">
        {/* Video Banner Section */}
        <FadeInReveal>
          <VideoBanner />
        </FadeInReveal>
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Company Description Section */}
        <FadeInReveal>
          <CompanyDescription />
        </FadeInReveal>
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Company Statistics Section */}
        <FadeInReveal >
          <CompanyStats />
        </FadeInReveal>
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Single Image Slider Section */}
        <FadeInReveal>
          <SingleImageSlider />
        </FadeInReveal>
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        <FadeInReveal>
          <WholeSalesPartners />
        </FadeInReveal>
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Success Stories Section */}
        <FadeInReveal>
          <SuccesStories />
        </FadeInReveal>
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        <FadeInReveal>
          <LatestDeals />
        </FadeInReveal>
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        <FadeInReveal>
          <TradeCorners />
        </FadeInReveal>
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        <FadeInReveal>
          <StoreLocator />
        </FadeInReveal>
      </div>

      <div className=" !pt-[40px] lg:!pt-[60px]">
        {/* Download App Section */}
        <FadeInReveal>
          <DownloadAppImage />
        </FadeInReveal>
      </div>
    </div>
  );
}