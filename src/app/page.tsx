import VideoBanner from "@/app/components/Banner";
import CompanyDescription from "@/app/components/Home/companyDescription";
import CompanyStats from "@/app/components/Home/companyStats";
import DownloadAppImage from "@/app/components/downloadAppImage";
import SingleImageSlider from "@/app/components/Home/singleImageSlider/singleImageSlider";
import SuccesStories from "@/app/components/sucessStories";
import StoreLocator from "@/app/components/Home/storeLocator";
import LatestDeals from "@/app/components/Home/latestDeals";
import TradeCorners from "@/app/components/Home/tradeCorners";
import WholeSalesPartners from "@/app/components/Home/wholeSalePartners";
import { FadeInReveal } from "./components/ScrollReveal";
import { getDataBySlug } from "@/utils/page.fetch";

export default async function Home() {
  const data = await getDataBySlug('/page/by-slug/home');
  console.log("data", data);

  // const pageData = {
  //   section_one: {
  //     id: 7,
  //     description: "We've been serving independent retailers for almost five decades with reliable prices, trusted partnerships and the scale of a wholesale leader.",
  //     title: "Built for <i>retailers</i> Trusted for <i>generations</i>",
  //     variant: "center",
  //     section_cta: {
  //       id: 21,
  //       title: "Join Dhamecha",
  //       link: "/join-dhamecha"
  //     },
  //     backgroundType: "video",
  //     section_media_desktop: {
  //       id: 2,
  //       documentId: "h8nbr9rssy53gab069bx516t",
  //       url: "./video/hero-video.mp4",
  //       alternativeText: null,
  //       mime: "video/mp4",
  //       ext: ".mp4",
  //       isUrlSigned: false
  //     },
  //     section_media_mobile: {
  //       id: 2,
  //       documentId: "h8nbr9rssy53gab069bx516t",
  //       url: "https://d2zauhv9s4ytmi.cloudfront.net/dummy_image_f2c3ef6449.png",
  //       alternativeText: null,
  //       mime: "image/png",
  //       ext: ".png",
  //       isUrlSigned: false
  //     }
  //   },
  //   section_four: {
  //     id: 7,
  //     title: "Success stories",
  //     sub_title_one: "See how retailers grow with DMART retailer club",
  //     sub_title_two: null,
  //     section_cta: {
  //       id: 23,
  //       title: "Learn about the club",
  //       link: "#"
  //     },
  //     success_stories: [
  //       {
  //         id: 3,
  //         documentId: "vijmfl037v7xdixj9cxy4jaf",
  //         title: "Tickford Superstore",
  //         slug: "#",
  //         cta_title: "Read Full Story",
  //         description: "With a renovated store and strong community ties, Tickford continues to grow its business using our Retail Club and Day 1 fascia.",
  //         media_desktop: {
  //           id: 2,
  //           documentId: "h8nbr9rssy53gab069bx516t",
  //           url: "/slide1.png",
  //           alternativeText: null,
  //           mime: "image/png",
  //           ext: ".png",
  //           isUrlSigned: false
  //         },
  //         media_mobile: {
  //           id: 2,
  //           documentId: "h8nbr9rssy53gab069bx516t",
  //           url: "/slide1.png",
  //           alternativeText: null,
  //           mime: "image/png",
  //           ext: ".png",
  //           isUrlSigned: false
  //         },

  //       },
  //       {
  //         id: 4,
  //         documentId: "vijmfl037v7xdixj9cxy4jaf",
  //         title: "Pravin Food & Wine",
  //         slug: "#",
  //         cta_title: "Read Full Story",
  //         description: "Pravin Supermarket has grown its store by staying proactive, joining our Retail Club, revamping its shopfront, and utilising in-store promotions to drive footfall in a highly competitive area.",
  //         media_desktop: {
  //           id: 3,
  //           documentId: "h8nbr9rssy53gab069bx516t",
  //           url: "/slide1.png",
  //           alternativeText: null,
  //           mime: "image/png",
  //           ext: ".png",
  //           isUrlSigned: false
  //         },
  //         media_mobile: {
  //           id: 3,
  //           documentId: "h8nbr9rssy53gab069bx516t",
  //           url: "/slide1.png",
  //           alternativeText: null,
  //           mime: "image/png",
  //           ext: ".png",
  //           isUrlSigned: false
  //         }
  //       },
  //       {
  //         id: 5,
  //         documentId: "vijmfl037v7xdixj9cxy4jaf",
  //         title: "Corner Store Plus",
  //         slug: "#",
  //         cta_title: "Read Full Story",
  //         description: "Small store, big dreams - expanded from corner shop to neighborhood favorite using our comprehensive retail support system.",
  //         media_desktop: {
  //           id: 3,
  //           documentId: "h8nbr9rssy53gab069bx516t",
  //           url: "/slide1.png",
  //           alternativeText: null,
  //           mime: "image/png",
  //           ext: ".png",
  //           isUrlSigned: false
  //         },
  //         media_mobile: {
  //           id: 3,
  //           documentId: "h8nbr9rssy53gab069bx516t",
  //           url: "/slide1.png",
  //           alternativeText: null,
  //           mime: "image/png",
  //           ext: ".png",
  //           isUrlSigned: false
  //         }
  //       },
  //       {
  //         id: 6,
  //         documentId: "vijmfl037v7xdixj9cxy4jaf",
  //         title: "Family Grocers United",
  //         slug: "#",
  //         cta_title: "Read Full Story",
  //         description: "Three generations of retail excellence, now powered by modern POS systems and inventory management for sustainable growth.",
  //         media_desktop: {
  //           id: 4,
  //           documentId: "h8nbr9rssy53gab069bx516t",
  //           url: "/slide1.png",
  //           alternativeText: null,
  //           mime: "image/png",
  //           ext: ".png",
  //           isUrlSigned: false
  //         },
  //         media_mobile: {
  //           id: 4,
  //           documentId: "h8nbr9rssy53gab069bx516t",
  //           url: "/slide1.png",
  //           alternativeText: null,
  //           mime: "image/png",
  //           ext: ".png",
  //           isUrlSigned: false
  //         }
  //       },
  //     ],
  //     darkBG: false,
  //   },
  // };

  return (
    <div className="min-h-screen mt-[105px] lg:mt-[120px]">
      <div className="w-full px-[20px] md:px-[40px] mx-auto !pt-[20px] !pb-[40px] !lg:pb-[60px]">
        {/* Video Banner Section */}
        <FadeInReveal>
          <VideoBanner data={data.section_one} />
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
          <SuccesStories data={data.section_four} />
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