import React from "react";
import { getDataBySlug } from "@/utils/page.fetch";
import PrivacyPolicyContent from "../components/PrivacyPolicy/privacyPolicyContent";

export async function generateMetadata() {
    const data = await getDataBySlug('/page/by-slug/privacy-policy', true);
    const siteURL = 'https://dhamecha-api.letschbang.com';
    const metaTitle = data?.metaTitle;
    const metaDescription = data?.metaDescription;

    const seoStructuredObject = {
        title: metaTitle,
        description: metaDescription,
        alternates: {
            canonical: data?.canonicalURL || `${siteURL}/privacy-policy`
        },
        keywords: data?.keywords ? [data.keywords] : '',
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: `${siteURL}/privacy-policy`,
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

export default async function PrivacyPolicypage() {
    const data = await getDataBySlug("/page/by-slug/privacy-policy")

    const { section_one } = data;

    return (
        <>
            <div className="custom-container mx-auto mt-[120px] lg:mt-[160px] mb-[80px] lg:mb-[120px]">
                <PrivacyPolicyContent data={section_one} />
            </div>
        </>
    )
}