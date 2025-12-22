import React from 'react'
import BrandsWinning from '../components/Supplier/BrandsWinning'
import SupplierBenefits from '../components/Supplier/SupplierBenefits'
import { getDataBySlug } from '@/utils/page.fetch';
import Banner from '../components/Banner';
import TradeCorners from '../components/tradeCorners';
import FAQ from '../components/FAQ';
import DepotSlider from '../components/Supplier/InDepotActivationSlider';
import PromotionalSlider from '../components/Supplier/PromotionalOpportunities';

export async function generateMetadata() {
    const data = await getDataBySlug('/page/by-slug/supplier', true);
    const siteURL = 'https://dhamecha-api.letschbang.com';
    const metaTitle = data?.metaTitle;
    const metaDescription = data?.metaDescription;

    const seoStructuredObject = {
        title: metaTitle,
        description: metaDescription,
        keywords: data?.keywords ? [data.keywords] : '',
        alternates: {
            canonical: data?.canonicalURL || `${siteURL}/supplier`
        },
        openGraph: {
            title: metaTitle,
            description: metaDescription,
            url: `${siteURL}/supplier`,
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

export default async function Supplier() {
    const data = await getDataBySlug('/page/by-slug/supplier');

    const {
        section_one,
        section_two,
        section_three,
        section_four,
        section_five,
        section_six,
        section_seven,
        section_eight
    } = data;

    const sliderData = section_four.section_cards;
    return (
        <div className='min-h-screen mt-[105px] lg:mt-[135px] overflow-hidden'>

            {
                section_one ? <div className="w-full px-[0px] md:px-[40px] mx-auto !pt-[0px] !pb-[40px] !lg:pb-[60px]"><Banner data={section_one} heroBanner={true} /></div> : null
            }

            {
                section_two ? <BrandsWinning data={section_two} /> : null
            }

            {
                section_three ? <SupplierBenefits data={section_three} /> : null
            }


            {
                section_four && sliderData ? <DepotSlider data={section_four} SliderData={sliderData}></DepotSlider> : null
            }

            {
                section_five ? <div className="!pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><TradeCorners data={section_five} /></div> : null
            }

            {
                section_six ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><PromotionalSlider data={section_six} /></div> : null
            }

            {
                section_seven ? <div className="w-full lg:px-[80px] mx-auto !pt-[0px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><Banner data={section_seven} heroBanner={false} roundedEdge={true} /></div> : null
            }

            {
                section_eight ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><FAQ data={section_eight}></FAQ></div> : null
            }
        </div>
    )
}