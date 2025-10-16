import React from "react";
import { FadeInReveal } from "../components/ScrollReveal";
// import DownloadAppImage from "../components/downloadAppImage";
import Image from "next/image";
import { Search } from "lucide-react";
import StoreAccordion from "../components/Store/StoreAccordion";

export default function Store() {
  return (
    <div>
      {/* Download App Section */}
      <div className="custom-container mx-auto mt-[100px] !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
        <p>store locator</p>
        <h3 className="text-h2-m">Find Your nearest depot</h3>

        <div className="relative lg:hidden my-6">
          <input
            type="text"
            placeholder="Enter your postcode or area name"
            className="bg-[#F8F8F8] w-full py-[11px] pl-[16px] pr-[50px] rounded-[8px] border-[1px] border-[#EEEEEE]"
          />
          <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#1E1E1E] cursor-pointer" />
        </div>

        <div className="lg:flex justify-between lg:mt-[60px]">
          {/* map */}
          <div className="w-full lg:w-[47%] mb-6 lg:mb-0">
            <Image
              src={"/images/map.png"}
              width={588}
              height={100}
              alt="map"
              className="w-full h-[390px] lg:h-full rounded-[20px]"
            />
          </div>

          {/* map content */}
          <div className="w-full lg:w-[47%]">
            <div className="relative hidden lg:block">
              <input
                type="text"
                placeholder="Enter your postcode or area name"
                className="bg-[#F8F8F8] w-full py-[11px] pl-[16px] pr-[50px] rounded-[8px] border-[1px] border-[#EEEEEE]"
              />
              <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#1E1E1E] cursor-pointer" />
            </div>

            <div className="lg:mt-[40px]">
              <FadeInReveal>
                <StoreAccordion />
              </FadeInReveal>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-[40px] lg:mt-[60px]">
        {/* <FadeInReveal>
          <DownloadAppImage />
        </FadeInReveal> */}
      </div>
    </div>
  );
}
