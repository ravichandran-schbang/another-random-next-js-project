import LeftAccordion from "@/app/components/ProductListingInner/LeftAccordion";
import ProductsCards from "@/app/components/ProductListingInner/ProductsCards";
import React from "react";

export default function page() {
  return (
    <div className="custom-container mx-auto mt-[160px]">
      <div className="flex justify-between">
        <LeftAccordion />

        <ProductsCards />
      </div>
    </div>
  );
}
