'use client';
import Image from "next/image";
import VideoBanner from "@/app/components/Home/Banner";
import CompanyDescription from "@/app/components/Home/companyDescription";
import CompanyStats from "@/app/components/Home/companyStats";
import DownloadAppImage from "@/app/components/Home/downloadAppImage";
import SingleImageSlider from "@/app/components/Home/singleImageSlider/singleImageSlider";
import SuccesStories from "@/app/components/Home/sucessStories";
import StoreLocator from "@/app/components/Home/storeLocator";
import LatestDeals from "@/app/components/Home/latestDeals";
import TradeCorners from "@/app/components/Home/tradeCorners";
import WholeSalesPartners from "@/app/components/Home/wholeSalePartners"

export default function Home() {
  return (
    <div className="min-h-screen mt-[105px] lg:mt-[120px]">
      <div className="w-full px-[20px] md:px-[40px] mx-auto !pt-[20px] !pb-[40px] !lg:pb-[60px]">
        {/* Video Banner Section */}
        <VideoBanner />
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Company Description Section */}
        <CompanyDescription />
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Company Statistics Section */}
        <CompanyStats />
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Single Image Slider Section */}
        <SingleImageSlider />
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        <WholeSalesPartners />
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        {/* Success Stories Section */}
        <SuccesStories />
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        <LatestDeals />
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        <TradeCorners />
      </div>

      <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        <StoreLocator />
      </div>

      <div className=" !pt-[40px] lg:!pt-[60px]">
        {/* Download App Section */}
        <DownloadAppImage />
      </div>


    </div>
  );
}