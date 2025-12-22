// import ClubBenefits from "../components/RetailClub/ClubBenefits"
import RetailClubWorks from "@/app/components/RetailClub/HowClubWorks";
import Banner from "../components/Banner";
import type { BannerData } from "@/types/Banner.type"
import WrapperData from "@/app/components/RetailClub/OnScrollDWrapper";
import { getDataBySlug } from "@/utils/page.fetch";
import SuccesStories from "@/app/components/sucessStories";
import FAQ from "@/app/components/FAQ"

export async function generateMetadata() {
    const data = await getDataBySlug('/page/by-slug/retailer-club', true);
    const siteURL = 'https://dhamecha-api.letschbang.com';
    const metaTitle = data?.metaTitle;
    const metaDescription = data?.metaDescription;

    const seoStructuredObject = {
        title: metaTitle,
        description: metaDescription,
        alternates: {
            canonical: data?.canonicalURL || `${siteURL}/retail-club`
        },
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: `${siteURL}/retail-club`,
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
    const data = await getDataBySlug("/page/by-slug/retailer-club");

    const { section_one, section_two, section_three, section_four, section_five, section_six } = data;

    const BannerData: BannerData = {
        id: section_five.id,
        variant: "center",
        background_type: "image",
        title: section_five.title,
        sub_title: section_five.sub_title_one,
        description: section_five.description,
        section_media_desktop: {
            url: section_five.section_bg_media_desktop.url,
            alternativeText: null,
            mime: section_five.section_bg_media_desktop.mime,
        },
        section_media_mobile: {
            url: section_five.section_bg_media_mobile.url,
            alternativeText: null,
            mime: section_five.section_bg_media_mobile.mime,
        },
        section_cta: {
            title: section_five.cta_title,
            link: section_five.cta_link
        }
    }

    return (
        <div className="w-full">

            <WrapperData BannerData={section_one} clubBenefitsData={section_two} />

            {
                section_three ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[120px] !pb-[40px] lg:!pb-[60px]"><SuccesStories data={section_three} /></div> : null
            }

            {
                (section_four.section_accordions && section_four.section_accordions.length > 0) ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><RetailClubWorks data={section_four} /> </div> : null
            }

            {
                (section_five) ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><Banner data={BannerData} heroBanner={false} roundedEdge={true} /></div> : null
            }

            {
                (section_six.section_accordions && section_six.section_accordions.length > 0) ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
                    <FAQ data={section_six} />
                </div> : null
            }
        </div>
    )
}