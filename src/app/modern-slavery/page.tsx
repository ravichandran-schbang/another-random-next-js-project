import { getDataBySlug } from "@/utils/page.fetch";
import React from "react";
import ModernSlaveryContent from "../components/modernSlavery/ModernSlaveryContent";
import ModernSlaveryActStatement from "../components/modernSlavery/ModernSlaveryAct";

export async function generateMetadata() {
    const data = await getDataBySlug('/page/by-slug/modern-slavery-act', true);
    const siteURL = 'https://dhamecha-api.letschbang.com';
    const metaTitle = data?.metaTitle;
    const metaDescription = data?.metaDescription;

    const seoStructuredObject = {
        title: metaTitle,
        description: metaDescription,
        alternates: {
            canonical: data?.canonicalURL || `${siteURL}/modern-slavery`
        },
        keywords: data?.keywords ? [data.keywords] : '',
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: `${siteURL}/modern-slavery`,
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

export default async function ModernSlaveryPage() {
    const data = await getDataBySlug("/page/by-slug/modern-slavery-act");

    const { section_one, section_two } = data;
    return (
        <>
            <div className="custom-container mx-auto mt-[80px] lg:mt-[120px] !pt-[40px] lg:!pt-[30px] !pb-[2px] lg:!pb-[30px]">
                <ModernSlaveryContent data={section_one} />
            </div>
            <div className="custom-container mx-auto !pt-[20px] lg:!pt-[30px] !pb-[40px] lg:!pb-[60px]">
                <ModernSlaveryActStatement data={section_two} />
            </div>
        </>
    )
}