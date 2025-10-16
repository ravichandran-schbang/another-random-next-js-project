"use client";
import React, { useState } from "react";
import LeftAccordion from "./LeftAccordion";
import ProductsCards from "./ProductsCards";

export default function ProductListingInner() {
  const [activeProduct, setactiveProduct] = useState<string>("All");
  
  return (
    <div className="custom-container mx-auto flex justify-between">
      <LeftAccordion setactiveProduct={setactiveProduct} activeProduct={activeProduct} />

      <ProductsCards activeProduct={activeProduct} />
    </div>
  );
}
