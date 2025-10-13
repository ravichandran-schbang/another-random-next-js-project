import React from "react";
import ProductCategories from "../components/ProductListing/ProductCategories";
import { FadeInReveal } from "../components/ScrollReveal";
import SingleImageSlider from "../components/Home/singleImageSlider/singleImageSlider";
import LatestDeals from "@/app/components/Home/latestDeals";
import ProductBestseller from "../components/ProductListing/ProductBestseller";

const sliderData = {
  id: 5,
  title: "Latest Deals",
  sub_title_one: "Flip through big time savings",
  featured_deals: [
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
    {
      id: 5,
      link: "#",
      image: {
        url: "/slide4.png",
      },
    },
    {
      id: 6,
      link: "#",
      image: {
        url: "/slide2.png",
      },
    },
  ],
};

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

export default function page() {
  return (
    <div className="min-h-screen mt-[105px] lg:mt-[120px]">
      <div className="mt-[140px] mb-[80px]">
        <FadeInReveal>
          <ProductCategories />
        </FadeInReveal>
      </div>
      {singleSliderData.featured_brands &&
      singleSliderData.featured_brands.length > 0 ? (
        <div className="custom-container mx-auto mb-[80px]">
          <SingleImageSlider data={singleSliderData} />
        </div>
      ) : null}

      {sliderData.featured_deals && sliderData.featured_deals.length > 0 ? (
        <div className="custom-container mx-auto mb-[80px]">
          <LatestDeals data={sliderData} />
        </div>
      ) : null}

      <div>
        <ProductBestseller />
      </div>
    </div>
  );
}
