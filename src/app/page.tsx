import VideoBanner from "@/app/components/Banner";
import CompanyDescription from "@/app/components/Home/companyDescription";
import CompanyStats from "@/app/components/Home/companyStats";
import DownloadAppImage from "@/app/components/downloadAppImage";
import SingleImageSlider from "@/app/components/Home/singleImageSlider/singleImageSlider";
import SuccesStories from "@/app/components/sucessStories";
import StoreLocator from "@/app/components/Home/storeLocator";
import LatestDeals from "@/app/components/Home/latestDeals";
import TradeCorners from "@/app/components/tradeCorners";
import WholeSalesPartners from "@/app/components/wholeSalePartners";
import { FadeInReveal } from "./components/ScrollReveal";
import { getDataBySlug } from "@/utils/page.fetch";
import ImageGallery from "./components/Home/imageGallery";

export async function generateMetadata() {
  const data = await getDataBySlug('/page/by-slug/home', true);
  const siteURL = 'https://dhamecha-api.letschbang.com';
  const metaTitle = data?.metaTitle;
  const metaDescription = data?.metaDescription;

  const seoStructuredObject = {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: data?.canonicalURL || `${siteURL}/`
    },
    keywords: data?.keywords ? [data.keywords] : '',
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${siteURL}/`,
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

export default async function Home() {
  const data = await getDataBySlug('/page/by-slug/home');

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



  // const singleSliderData = {
  //   "id": 25,
  //   'featured_brands': [
  //     {
  //       'id': 1,
  //       'link': '#',
  //       'image': {
  //         'url': '/slide1.png'
  //       }
  //     },
  //     {
  //       'id': 2,
  //       'link': '#',
  //       'image': {
  //         'url': '/slide2.png'
  //       }
  //     },
  //     {
  //       'id': 3,
  //       'link': '#',
  //       'image': {
  //         'url': '/slide3.png'
  //       }
  //     },
  //     {
  //       'id': 4,
  //       'link': '#',
  //       'image': {
  //         'url': '/slide4.png'
  //       }
  //     },
  //   ]
  // }

  return (
    <div className="min-h-screen mt-[105px] lg:mt-[125px]">
      {/* Video Banner Section */}
      {
        section_one ? <div className="w-full px-[0px] md:px-[20px] lg:px-[40px] mx-auto md:pt-[20px] lg:!pt-[15px] !pb-[40px] lg:!pb-[60px]"><VideoBanner data={section_one} heroBanner={true} /></div> : null
      }

      {/* Company Description Section */}
      {
        section_two ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><CompanyDescription data={section_two} /></div> : null
      }

      {/* Company Stats Section */}
      {
        (section_two.section_cards && section_two.section_cards.length > 0) ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><FadeInReveal><CompanyStats data={section_two} /></FadeInReveal></div> : null
      }

      {/* Single Image Slider Section */}
      {
        (section_two.section_medias_desktop && section_two.section_medias_desktop.length > 0) ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><SingleImageSlider data={section_two} /></div> : null
      }

      {/* Whole Sales Partners Section */}
      {
        section_three ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><FadeInReveal><WholeSalesPartners data={section_three} /></FadeInReveal></div> : null
      }

      {/* Success Stories Section */}
      {
        section_four ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><SuccesStories data={section_four} /></div> : null
      }

      {/* Latest deals Section  */}
      {
        (section_five.latest_deals && section_five.latest_deals.length > 0) ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><LatestDeals data={section_five} /></div> : null
      }

      {/* Trade Corners Section */}
      {
        section_six ? <div className="!pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><TradeCorners data={section_six} /></div> : null
      }

      {/* Store Locator Section */}
      {
        section_seven ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><StoreLocator data={section_seven} /></div> : null
      }

      {
        section_eight ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><ImageGallery data={section_eight} /></div> : null
      }

      {/* Download App Section */}
      {
        section_nine ? <div className=" !pt-[40px] lg:!pt-[60px]"><DownloadAppImage data={section_nine} /></div> : null
      }
    </div>
  );
}