"use client";
import React, { useState } from "react";
import { FadeInReveal, SplitTextReveal, WordReveal } from "../ScrollReveal";
import Typography from "../typography";
import Button from "../ui/buttonAnimation";
import Button2 from "../ui/ButtonLineAnimation";
import ProductDetailCard from "../ProductDetailCard";

interface ProductBestsellerData {
  title: string | null;
  sub_title: string | null;
  section_cta: {
    title: string | null;
    link: string | null;
  }
  featured_products: Array<{
    title: string | null;
    listing_page_cta_title: string | null;
    listing_page_cta_link: string | null;
    cache_data: Array<{
      productCode: number;
      imageUrl: string | null;
      description: string | null;
      packageDescription: string;
      unitOfSelling: number;
      promotionName: string | null;
      categoryName: string | null;
      mainCategoryName?: string | null;
    }>
  }>
}

interface ProductBestsellerProps {
  data?: ProductBestsellerData
}

const ProductBestseller: React.FC<ProductBestsellerProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState(0);

  const getCategorySlug = (categoryName: string | null | undefined): string => {
    if (!categoryName) return 'category';
    return categoryName
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/&/g, 'and')
      .replace(/[^a-z0-9-]/g, '');
  };

  // Return null or a loading state if no data
  if (!data) {
    return null;
  }

  return (
    <div className="w-full custom-container mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-[56px]">
        <div className="flex flex-col gap-2 mb-6 md:mb-0">
          <SplitTextReveal splitType="words" stagger={0.05}>
            <Typography variant="h2-s" className="text-[var(--color-grey-60)] uppercase text-xs md:text-base">
              {data.title || "Bestsellers in Demand"}
            </Typography>
          </SplitTextReveal>
          <WordReveal stagger={0.1} duration={0.6}>
            <Typography variant="h2-m" className="text-xl md:text-2xl lg:text-3xl">
              {data.sub_title || "Stock the Favourites, Guaranteed Sales"}
            </Typography>
          </WordReveal>
        </div>
        {data.section_cta?.title && (
          <div className="hidden lg:block">
            <FadeInReveal>
              <Button
                darkBGText={false}
                title={data.section_cta.title}
                href={data.section_cta.link || "#"}
              />
            </FadeInReveal>
          </div>
        )}
      </div>

      {/* Mobile/Tablet Tab Navigation */}
      <div className="block lg:hidden mb-6">
        {/* Tab Headers - Horizontally Scrollable */}
        <div className="overflow-hidden mb-6">
          <div className="flex flex-wrap gap-3 min-w-full">
            {data.featured_products?.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap
                  ${activeTab === index
                    ? 'bg-[#6B21A8] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
              >
                {category.title || "Category"}
              </button>
            ))}
          </div>
        </div>

        {/* Active Tab Content for Mobile */}
        {data.featured_products?.[activeTab] && (
          <div>
            {/* Tab Category Header with CTA */}
            <div className="flex justify-between items-center mb-4">
              <Typography variant="h3" className="!font-medium text-lg">
                {data.featured_products[activeTab].title}
              </Typography>
              {data.featured_products[activeTab].listing_page_cta_title && (
                <Button2
                  title={data.featured_products[activeTab].listing_page_cta_title}
                  href={`/product-listing/${getCategorySlug(data.featured_products[activeTab].title)}`}
                  className="hidden lg:block"
                />
              )}
            </div>

            {/* Products Grid for Active Tab */}
            <div className="grid grid-cols-2 gap-3">
              {data.featured_products[activeTab].cache_data?.map((product, productIndex) => (
                <div key={product.productCode || productIndex}>
                  <ProductDetailCard
                    productCode={product.productCode}
                    imageUrl={product.imageUrl}
                    description={product.description}
                    packageDescription={product.packageDescription}
                    promotionName={product.promotionName}
                    unitOfSelling={product.unitOfSelling}
                  />
                </div>
              ))}
            </div>

            {/* View All Products Button for Mobile */}
            {data.featured_products[activeTab].listing_page_cta_title && (
              <div className="mt-6 flex justify-center">
                <Button
                  title={data.featured_products[activeTab].listing_page_cta_title || "View All Products"}
                  href={`/product-listing/${getCategorySlug(data.featured_products[activeTab].title)}`}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Desktop Layout - Show All Categories */}
      <div className="hidden lg:block">
        {data.featured_products?.map((category, index) => (
          <div className="mb-[80px]" key={index}>
            <div className="flex justify-between mb-[24px]">
              <div className="flex flex-col gap-2">
                <WordReveal stagger={0.1} duration={0.6}>
                  <Typography variant="h3" className="!font-medium">
                    {category.title || "Category"}
                  </Typography>
                </WordReveal>
              </div>
              {category.listing_page_cta_title && (
                <div className="flex items-end">
                  <FadeInReveal>
                    <Button2
                      title={category.listing_page_cta_title}
                      href={`/product-listing/${getCategorySlug(category.title)}`}
                    />
                  </FadeInReveal>
                </div>
              )}
            </div>

            <div className="w-full h-full grid grid-cols-3 xl:grid-cols-5 gap-4">
              {category.cache_data?.map((product, productIndex) => (
                <FadeInReveal
                  delay={index * 0.05}
                  key={`product-${product.productCode || index}`}
                >
                  <div key={product.productCode || productIndex} className="h-full">
                    <ProductDetailCard
                      productCode={product.productCode}
                      imageUrl={product.imageUrl}
                      description={product.description}
                      packageDescription={product.packageDescription}
                      promotionName={product.promotionName}
                      unitOfSelling={product.unitOfSelling}
                    />
                  </div>
                </FadeInReveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductBestseller;