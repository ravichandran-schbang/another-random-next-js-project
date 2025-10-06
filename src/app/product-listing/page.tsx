import React from "react";
import ProductCategories from "../components/ProductListing/ProductCategories";
import { FadeInReveal } from "../components/ScrollReveal";

export default function page() {
  return (
    <div>
      <FadeInReveal>
        <ProductCategories />
      </FadeInReveal>
    </div>
  );
}
