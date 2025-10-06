import LeftAccordion from "@/app/components/ProductListingInner/LeftAccordion";
import ProductsCards from "@/app/components/ProductListingInner/ProductsCards";
import React from "react";

export default function page() {
  return (
    <div className="mt-[160px]">
      <div className="custom-container mx-auto flex justify-between">
        <LeftAccordion />

        <ProductsCards />
      </div>

      {/* <FadeInReveal>
          <DownloadAppImage />
        </FadeInReveal> */}
    </div>
  );
}
