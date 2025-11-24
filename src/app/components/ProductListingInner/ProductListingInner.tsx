"use client";
import React, { useState, useMemo, useEffect } from "react";
import LeftAccordion from "./LeftAccordion";
import ProductsCards from "./ProductsCards";
import type { ProductCatAccordianData } from "@/types/products/InnerProductCatAccordian.type";
import type { ProductsSection } from "@/types/products/productsDetailsCard.type"

interface InnerProductData {
  leftAccordData: ProductCatAccordianData
  productCardData: ProductsSection
  selectedCategory: string;
}

export default function ProductListingInner({ leftAccordData, productCardData, selectedCategory }: InnerProductData) {
  // Debug: Log available categories
  useEffect(() => {
    console.log("Selected Category from URL:", selectedCategory);
    console.log("Available accordion categories:", leftAccordData.product_categories?.map(c => c.name));
    console.log("Unique mainCategoryNames in products:",
      [...new Set(productCardData.data.map(p => p.mainCategoryName))]);
  }, [selectedCategory, leftAccordData, productCardData]);

  // Find matching category from accordion data
  const matchedCategory = useMemo(() => {
    const found = leftAccordData.product_categories?.find(
      cat => cat.name.toLowerCase() === selectedCategory.toLowerCase() ||
        cat.slug === selectedCategory.toLowerCase().replace(/\s+/g, '-')
    );
    return found?.name || selectedCategory;
  }, [selectedCategory, leftAccordData]);

  const [selectedMainCategory, setSelectedMainCategory] = useState<string>(matchedCategory);
  const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);

  // Filter products based on selected categories with very flexible matching
  const filteredProducts = useMemo(() => {
    if (!selectedMainCategory) {
      return productCardData.data; // Show all if no category selected
    }

    return productCardData.data.filter((product) => {
      const productMainCategory = (product.mainCategoryName || '').toLowerCase();
      const selectedMainCat = selectedMainCategory.toLowerCase();

      // Very flexible matching
      const matchesMainCategory =
        productMainCategory === selectedMainCat ||
        productMainCategory.includes(selectedMainCat) ||
        selectedMainCat.includes(productMainCategory) ||
        productMainCategory.replace(/\s+/g, '-') === selectedMainCat.replace(/\s+/g, '-');

      const matchesSubCategory = selectedSubCategories.length > 0
        ? selectedSubCategories.some(subCat =>
          product.categoryName?.toLowerCase() === subCat.toLowerCase()
        )
        : true;

      return matchesMainCategory && matchesSubCategory;
    });
  }, [productCardData.data, selectedMainCategory, selectedSubCategories]);

  // Debug filtered results
  useEffect(() => {
    console.log("Filtered products count:", filteredProducts.length);
  }, [filteredProducts]);

  const handleSubCategoryToggle = (subcategory: string) => {
    setSelectedSubCategories(prev =>
      prev.includes(subcategory)
        ? prev.filter(cat => cat !== subcategory)
        : [...prev, subcategory]
    );
  };

  const handleMainCategoryChange = (category: string) => {
    setSelectedMainCategory(category);
    setSelectedSubCategories([]);
  };

  return (
    <div className="custom-container mx-auto flex justify-between">
      <LeftAccordion
        data={leftAccordData}
        activeCategory={selectedMainCategory}
        selectedSubCategories={selectedSubCategories}
        onSubCategoryToggle={handleSubCategoryToggle}
        onMainCategoryChange={handleMainCategoryChange}
      />

      <ProductsCards
        data={filteredProducts}
        activeCategory={selectedMainCategory}
        activeSubCategories={selectedSubCategories}
        totalCount={filteredProducts.length}
      />
    </div>
  );
}