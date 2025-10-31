import React from "react";
import ProductCategories from "../components/ProductListing/ProductCategories";
import { FadeInReveal } from "../components/ScrollReveal";
import SingleImageSlider from "../components/Home/singleImageSlider/singleImageSlider";
import LatestDeals from "@/app/components/Home/latestDeals";
import ProductBestseller from "../components/ProductListing/ProductBestseller";
import { getDataBySlug } from "@/utils/page.fetch";


const singleSliderData = {
  id: 25,
  featured_brands: [
    {
      id: 1,
      link: "#",
      image: {
        url: "/slide1.png",
      },
    },
    {
      id: 2,
      link: "#",
      image: {
        url: "/slide2.png",
      },
    },
    {
      id: 3,
      link: "#",
      image: {
        url: "/slide3.png",
      },
    },
    {
      id: 4,
      link: "#",
      image: {
        url: "/slide4.png",
      },
    },
  ],
};

export default async function page() {
  const data = await getDataBySlug('/page/by-slug/products');
  const {
    section_one,
    section_two,
    section_three
  } = data;
  return (
    <div className="min-h-screen mt-[105px] lg:mt-[125px] overflow-hidden">
      <div className="custom-container mx-auto !pt-[18px] lg:!pt-[15px] !pb-[40px] lg:!pb-[60px]">
        {section_one.product_categories && section_one.product_categories.length > 0 ? (
          <FadeInReveal>
            <ProductCategories data={section_one} />
          </FadeInReveal>
        ) : null}

      </div>
      {singleSliderData.featured_brands &&
        singleSliderData.featured_brands.length > 0 ? (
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
      )
        : null
      }

    </div>
  );
}
