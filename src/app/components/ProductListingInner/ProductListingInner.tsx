"use client";

import React, { useState, useEffect, useCallback } from "react";
import LeftAccordion from "./LeftAccordion";
import ProductsCards from "./ProductsCards";
import MobileCategoryFilter from "./MobileCategoryFilter";
import { getProducts } from "@/utils/productApi.fetch";
import type { ProductCategory, SubCategory } from "@/types/products/InnerProductCatAccordian.type";
import type { ProductDetailCardProps } from "@/types/products/productsDetailsCard.type";

interface ProductListingInnerProps {
  categories: ProductCategory[];
  initialCategorySlug: string;
  initialCategoryName: string;
}

export default function ProductListingInner({
  categories,
  initialCategorySlug,
  initialCategoryName,
}: ProductListingInnerProps) {
  // State for selected main category
  const [activeMainCategory, setActiveMainCategory] = useState<string>(initialCategoryName);
  // State for selected subcategory (default to "All")
  const [activeSubCategory, setActiveSubCategory] = useState<string>("All");
  // State for products
  const [products, setProducts] = useState<ProductDetailCardProps[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalProducts, setTotalProducts] = useState<number>(0);
  const pageSize = 20;

  // Find the active category data
  const activeCategoryData = categories.find(
    (cat) => cat.data.category.categoryName === activeMainCategory
  );

  // Get subcategories for the active category
  const activeSubCategories: SubCategory[] = activeCategoryData?.data.subCategory || [];

  // Fetch products when category/subcategory/page changes
  const fetchProducts = useCallback(async () => {
    if (!activeMainCategory) return;

    setLoading(true);
    try {
      const response = await getProducts({
        page: currentPage,
        pageSize,
        mainCategoryName: activeMainCategory,
        categoryName: activeSubCategory === "All" ? undefined : activeSubCategory,
      });

      setProducts(response.data);
      setTotalPages(response.meta.pagination.pageCount);
      setTotalProducts(response.meta.pagination.total);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [activeMainCategory, activeSubCategory, currentPage, pageSize]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Handle main category change
  const handleMainCategoryChange = (categoryName: string) => {
    setActiveMainCategory(categoryName);
    setActiveSubCategory("All");
    setCurrentPage(1);
  };

  // Handle subcategory change
  const handleSubCategoryChange = (subCategoryName: string) => {
    setActiveSubCategory(subCategoryName);
    setCurrentPage(1);
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 200, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col lg:flex-row justify-between gap-6 lg:gap-8">
      {/* Mobile Category Filter */}
      <MobileCategoryFilter
        categories={categories}
        activeMainCategory={activeMainCategory}
        activeSubCategory={activeSubCategory}
        subCategories={activeSubCategories}
        onMainCategoryChange={handleMainCategoryChange}
        onSubCategoryChange={handleSubCategoryChange}
      />

      {/* Desktop Left Accordion */}
      <LeftAccordion
        categories={categories}
        activeMainCategory={activeMainCategory}
        activeSubCategory={activeSubCategory}
        initialCategorySlug={initialCategorySlug}
        onMainCategoryChange={handleMainCategoryChange}
        onSubCategoryChange={handleSubCategoryChange}
      />

      {/* Products Grid */}
      <ProductsCards
        products={products}
        loading={loading}
        activeMainCategory={activeMainCategory}
        activeSubCategory={activeSubCategory}
        currentPage={currentPage}
        totalPages={totalPages}
        totalProducts={totalProducts}
        onPageChange={handlePageChange}
        onSubCategoryChange={handleSubCategoryChange}
        subCategories={activeSubCategories}
      />
    </div>
  );
}