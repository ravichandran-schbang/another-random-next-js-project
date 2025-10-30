import React from "react";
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
    }>
  }>
}

interface ProductBestsellerProps {
  data?: ProductBestsellerData
}

const ProductBestseller: React.FC<ProductBestsellerProps> = ({ data }) => {
  // Return null or a loading state if no data
  if (!data) {
    return null;
  }

  return (
    <div className="w-full custom-container mx-auto">
      <div className="flex justify-between items-end mb-[56px]">
        <div className="md:flex flex-col gap-2">
          <SplitTextReveal splitType="words" stagger={0.05}>
            <Typography variant="h2-s" className="text-[var(--color-grey-60)]">
              {data.title || "Bestsellers in Demand"}
            </Typography>
          </SplitTextReveal>
          <WordReveal stagger={0.1} duration={0.6}>
            <Typography variant="h2-m">
              {data.sub_title || "Stock the Favourites, Guaranteed Sales"}
            </Typography>
          </WordReveal>
        </div>
        {data.section_cta?.title && (
          <div className="md:flex items-end hidden lg:block">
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
              <div className="hidden md:flex items-end">
                <FadeInReveal>
                  <Button2
                    title={category.listing_page_cta_title}
                    href={category.listing_page_cta_link || "#"}
                  />
                </FadeInReveal>
              </div>
            )}
          </div>

          <div className="w-full grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {category.cache_data?.map((product, productIndex) => (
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
        </div>
      ))}
    </div>
  );
}

export default ProductBestseller;