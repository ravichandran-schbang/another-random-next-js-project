import React from "react";
import {
    FadeInReveal,
    SplitTextReveal,
    WordReveal,
} from "../components/ScrollReveal";
import Typography from "../components/typography";
import Image from "next/image";
import Form from "../components/RetailerForm/Form";
import FAQ from "../components/FAQ";
import { getDataBySlug } from "@/utils/page.fetch";


export async function generateMetadata() {
    const data = await getDataBySlug('/page/by-slug/retailer-form', true);
    const siteURL = 'https://dhamecha-api.letschbang.com';
    const metaTitle = data?.metaTitle;
    const metaDescription = data?.metaDescription;

    const seoStructuredObject = {
        title: metaTitle,
        description: metaDescription,
        alternates: {
            canonical: data?.canonicalURL || `${siteURL}/retailer-form`
        },
        keywords: data?.keywords ? [data.keywords] : '',
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: `${siteURL}/retailer-form`,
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
    const data = await getDataBySlug("/page/by-slug/retailer-form");
    // console.log(data);

    const { section_one, section_two } = data;

    return (
        <div className="custom-container mx-auto mt-[120px] lg:mt-[160px] mb-[80px] lg:mb-[120px]">
            {section_one?.title && (
                <SplitTextReveal splitType="words" stagger={0.05}>
                    <Typography variant="h2-s" className="tracking-[1.96px]">
                        {section_one?.title}
                    </Typography>
                </SplitTextReveal>
            )}

            {section_one?.sub_title && (
                <WordReveal stagger={0.1} duration={0.6}>
                    <Typography
                        variant="h3"
                        className="tracking-[-0.24px] md:tracking-[-0.4px] lg:max-w-[70%]"
                    >
                        {section_one?.sub_title}
                    </Typography>
                </WordReveal>
            )}

            {/* Input Fields */}
            <div className="pt-6 lg:pt-[60px] pb-[80px] lg:pb-[40px] flex flex-col-reverse lg:flex-row justify-between">
                <Form />

                <FadeInReveal
                    delay={0.8}
                    className="lg:w-[40%] h-[294px] md:h-[450px] xl:h-[820px] rounded-2xl outline-hidden mb-8 lg:mb-0"
                >
                    <Image
                        src={section_one.section_media_desktop.url}
                        alt="Banner"
                        width={595}
                        height={820}
                        className="w-full h-full rounded-2xl object-cover hidden md:block"
                    />

                    <Image
                        src={section_one.section_media_mobile.url}
                        alt="Banner"
                        width={595}
                        height={820}
                        className="w-full h-full rounded-2xl object-cover md:hidden"
                    />
                </FadeInReveal>
            </div>

            <div>
                {section_two && (
                    <FadeInReveal className="mt-6 lg:mt-14">
                        <FAQ data={section_two} />
                    </FadeInReveal>
                )}
            </div>
        </div>
    );
}
