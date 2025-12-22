import Banner from "@/app/components/Banner";
import DownloadAppImage from "@/app/components/downloadAppImage";
import SuccesStories from "@/app/components/sucessStories";
import WholeSalesPartners from "@/app/components/wholeSalePartners";
import Testimonial from "../components/Testimonial";
import FAQ from "../components/FAQ";
import { getDataBySlug } from "@/utils/page.fetch";
import { FadeInReveal } from "../components/ScrollReveal";

export async function generateMetadata() {
    const data = await getDataBySlug('/page/by-slug/retailer', true);
    const siteURL = 'https://dhamecha-api.letschbang.com';
    const metaTitle = data?.metaTitle;
    const metaDescription = data?.metaDescription;

    const seoStructuredObject = {
        title: metaTitle,
        description: metaDescription,
        alternates: {
            canonical: data?.canonicalURL || `${siteURL}/retailer`
        },
        keywords: data?.keywords ? [data.keywords] : '',
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: `${siteURL}/retailer`,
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
    const data = await getDataBySlug('/page/by-slug/retailer');

    const {
        section_one,
        section_two,
        section_three,
        section_four,
        section_five,
        section_six,
        section_seven,
        section_eight,
    } = data;

    return (
        <div className=" mt-[105px] lg:mt-[125px]">
            {/* Video Banner Section */}
            {
                section_one ? <div className="w-full px-[0px] md:px-[20px] mx-auto md:pt-[20px] lg:!pt-[15px] !pb-[40px] lg:!pb-[60px]"><Banner data={section_one} heroBanner={true} /></div> : null
            }

            {/* Whole Sales Partners Section */}
            {
                section_two ? <div className="custom-container mx-auto !pt-[20px] lg:!pt-[30px] !pb-[40px] lg:!pb-[60px]"><FadeInReveal><WholeSalesPartners data={section_two} /></FadeInReveal></div> : null
            }

            {/* Testimonial  Section */}
            {
                section_three ? <div className=" !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><FadeInReveal><Testimonial data={section_three} /></FadeInReveal></div> : null
            }

            {
                section_four ? <div className="w-full lg:px-[80px] mx-auto !pt-[0px] lg:!pt-[60px] !pb-[0px] lg:!pb-[60px] lg:bg-[var(--color-violet-100)]"> <Banner data={section_four} heroBanner={false} roundedEdge={true} /> </div> : null
            }

            {
                section_five ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px] lg:bg-[var(--color-violet-100)]"><SuccesStories data={section_five} darkBG={true} /></div> : null
            }

            {
                section_six ? <div className=" w-full lg:px-[80px] mx-auto !pt-[0px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><Banner data={section_six} heroBanner={false} roundedEdge={true} /></div> : null
            }

            {
                section_seven ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><FAQ data={section_seven}></FAQ></div> : null
            }

            {
                section_eight ? <div className="!pt-[40px] lg:!pt-[60px]"><DownloadAppImage data={section_eight} /></div> : null
            }
        </div>
    );
}