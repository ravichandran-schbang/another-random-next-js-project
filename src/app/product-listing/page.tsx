import React from "react";
import ProductCategories from "../components/ProductListing/ProductCategories";
import { FadeInReveal } from "../components/ScrollReveal";
import SingleImageSlider from "../components/Home/singleImageSlider/singleImageSlider";
import LatestDeals from "@/app/components/Home/latestDeals";
import ProductBestseller from "../components/ProductListing/ProductBestseller";
import { getDataBySlug } from "@/utils/page.fetch";
import { getProductCategoryImages } from "@/utils/productApi.fetch";
import DownloadAppImage from "../components/downloadAppImage";


export async function generateMetadata() {
  const data = await getDataBySlug('/page/by-slug/products', true);
  const siteURL = 'https://dhamecha-api.letschbang.com';
  const metaTitle = data?.metaTitle;
  const metaDescription = data?.metaDescription;

  const seoStructuredObject = {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: data?.canonicalURL || `${siteURL}/product-listing`
    },
    keywords: data?.keywords ? [data.keywords] : '',
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${siteURL}/product-listing`,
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
  const [data, categoryImages] = await Promise.all([
    getDataBySlug('/page/by-slug/products'),
    getProductCategoryImages({ pageSize: 20 }),
  ]);

  const {
    section_one,
    section_two,
    section_three,
    section_four
  } = data;

  return (
    <div className="min-h-screen mt-[105px] lg:mt-[125px] overflow-hidden">
      <div className="custom-container mx-auto !pt-[18px] lg:!pt-[15px] !pb-[40px] lg:!pb-[60px]">
        {section_one.product_categories && section_one.product_categories.length > 0 ? (
          <FadeInReveal>
            <ProductCategories data={section_one} categoryImages={categoryImages} />
          </FadeInReveal>
        ) : null}
      </div>

      {section_one.section_medias_desktop.length > 0 &&
        section_one.section_medias_mobile.length > 0 ? (
        <div className="custom-container mx-auto mb-[80px]">
          <SingleImageSlider data={section_one} />
        </div>
      ) : null}

      {section_two.latest_deals && section_two.latest_deals.length > 0 ? (
        <div className="custom-container mx-auto mb-[80px]">
          <LatestDeals data={section_two} />
        </div>
      ) : null}

      {section_three.featured_products && section_three.featured_products.length > 0 ? (
        <div>
          <ProductBestseller data={section_three} />
        </div>
      ) : null}

      {section_four ? (
        <div className="!pt-[40px] lg:!pt-[60px]">
          <DownloadAppImage data={section_four} />
        </div>
      ) : null}
    </div>
  );
}