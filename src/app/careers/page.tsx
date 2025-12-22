import React from "react";
import Banner from "../components/Banner";
import { getDataBySlug } from "@/utils/page.fetch";
import OnScrollAnimation from "../components/careers/OnScrollAniamtion";
import WorksWithUs from "../components/careers/WhyWorksWithUS";
import TestimonialSlider from "../components/Testimonial";
import SecondaryBanner from "@/app/components/Banner";
import OnScrollImageSlide from "../components/careers/OnScrollSlider";

export async function generateMetadata() {
    const data = await getDataBySlug('/page/by-slug/careers', true);
    const siteURL = 'https://dhamecha-api.letschbang.com';
    const metaTitle = data?.metaTitle;
    const metaDescription = data?.metaDescription;

    const seoStructuredObject = {
        title: metaTitle,
        description: metaDescription,
        alternates: {
            canonical: data?.canonicalURL || `${siteURL}/careers`
        },
        keywords: data?.keywords ? [data.keywords] : '',
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: `${siteURL}/careers`,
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
    const data = await getDataBySlug("/page/by-slug/careers");

    const {
        section_one,
        section_two,
        section_three,
        section_four,
        section_five,
        section_six
    } = data;

    return (
        <div className=" min-h-screen mt-[105px] lg:mt-[135px]">
            {section_one && (
                <div className="w-full px-[0px] md:px-[40px] mx-auto lg:!pt-[18px] !pb-[40px] lg:!pb-[60px]">
                    <Banner data={section_one} heroBanner={true} centerVariantDesc="!hidden" />
                </div>
            )}

            {section_two?.description && (
                <div className=" pt-[40px] lg:!pt-[60px] pb-[40px] lg:!pb-[0px]" >
                    <OnScrollAnimation data={section_two} />
                </div>
            )}

            {section_three && (
                <div className="custom-container mx-auto !pt-[40px] lg:!pt-[0px] !pb-[40px] lg:!pb-[60px]">
                    <WorksWithUs data={section_three} />
                </div>
            )}

            {section_four.featured_testimonials.length > 0 && (
                <div className=" !pt-[40px] lg:!pt-[0px] !pb-[40px] lg:!pb-[60px]">
                    <TestimonialSlider data={section_four} />
                </div>
            )}

            {section_five && (
                <div className="w-full lg:px-[80px] mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
                    <SecondaryBanner data={section_five} heroBanner={false} roundedEdge={true} centerVariantDesc="!hidden" />
                </div>
            )}

            {section_six && (
                <div className="!pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
                    <OnScrollImageSlide data={section_six} />
                </div>
            )}

        </div>
    );
}