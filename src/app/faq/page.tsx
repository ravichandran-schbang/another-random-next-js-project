import React from 'react';
import FAQ from '@/app/components/FAQ';
import { getDataBySlug } from '@/utils/page.fetch';
import DownloadAppImage from "@/app/components/downloadAppImage";
import { FadeInReveal } from '../components/ScrollReveal';

export async function generateMetadata() {
    const data = await getDataBySlug('/page/by-slug/faq', true);
    const siteURL = 'https://dhamecha-api.letschbang.com';
    const metaTitle = data?.metaTitle;
    const metaDescription = data?.metaDescription;

    const seoStructuredObject = {
        title: metaTitle,
        description: metaDescription,
        alternates: {
            canonical: data?.canonicalURL || `${siteURL}/faq`
        },
        keywords: data?.keywords ? [data.keywords] : '',
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: `${siteURL}/faq`,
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

export default async function FAQPage() {
    const data = await getDataBySlug('/page/by-slug/faq');

    if (!data) {
        return (
            <div className='min-h-screen mt-[105px] lg:mt-[135px] overflow-hidden'>
                <div className='custom-container mx-auto !pt-[20px] lg:!pt-[20px] !pb-[40px] lg:!pb-[60px]'>
                    <p>FAQ content is currently unavailable.</p>
                </div>
            </div>
        );
    }

    const { section_one, section_two } = data;

    return (
        <div className='min-h-screen mt-[105px] lg:mt-[135px] overflow-hidden'>
            {section_one.section_accordions.length > 0 ?
                <FadeInReveal delay={0.5}>
                    <div className='custom-container mx-auto !pt-[20px] lg:!pt-[20px] !pb-[40px] lg:!pb-[60px]'>
                        <FAQ data={section_one} />
                    </div> </FadeInReveal> : null

            }

            {
                section_two ? <div className="!pt-[40px] lg:!pt-[60px]"><DownloadAppImage data={section_two} /></div> : null
            }
        </div>
    )

}   