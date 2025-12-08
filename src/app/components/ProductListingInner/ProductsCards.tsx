"use client";

import React from "react";
import ProductDetailCard from "../ProductDetailCard";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Typography from "../typography";
import { FadeInReveal, SplitTextReveal } from "../ScrollReveal";
import clsx from "clsx";
import type { ProductDetailCardProps } from "@/types/products/productsDetailsCard.type";
import type { SubCategory } from "@/types/products/InnerProductCatAccordian.type";
import Button from "../ui/buttonAnimation";

interface ProductCardsProps {
  products: ProductDetailCardProps[];
  loading: boolean;
  activeMainCategory: string;
  activeSubCategory: string;
  currentPage: number;
  totalPages: number;
  totalProducts: number;
  onPageChange: (page: number) => void;
  onSubCategoryChange: (subCategoryName: string) => void;
  subCategories: SubCategory[];
}

export default function ProductsCards({
  products,
  loading,
  activeMainCategory,
  activeSubCategory,
  currentPage,
  totalPages,
  totalProducts,
  onPageChange,
}: ProductCardsProps) {

  const getBreadcrumb = () => {
    const parts = ["Products", activeMainCategory];
    if (activeSubCategory !== "All") {
      parts.push(activeSubCategory);
    }
    return parts;
  };

  const breadcrumbParts = getBreadcrumb();

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="w-full lg:w-[75%] mb-[20px] lg:mb-[40px]">
      {/* Breadcrumb - Hidden on mobile since category shows in dropdown */}
      <div className="hidden lg:block mb-2">
        {breadcrumbParts.map((part, index) => (
          <span key={index}>
            <span
              className={clsx(
                "text-base font-inter",
                index === breadcrumbParts.length - 1
                  ? "text-violet-80 font-medium"
                  : "text-grey-20"
              )}
            >
              {part}
            </span>
            {index < breadcrumbParts.length - 1 && (
              <span className="text-grey-20 text-base font-inter">/</span>
            )}
          </span>
        ))}
        <span className="text-violet-80 font-medium text-base font-inter ml-1">
          ({totalProducts})
        </span>
      </div>

      {/* <div className="lg:hidden mb-2">
        <span className="text-violet-80 font-medium text-sm font-inter">
          {activeSubCategory === "All" ? activeMainCategory : activeSubCategory} ({totalProducts})
        </span>
      </div> */}

      {/* Description */}
      <div className="hidden lg:block">
        <SplitTextReveal splitType="words" stagger={0.02}>
          <Typography variant="body-s" className="text-grey-60 pt-2 pb-4 lg:pb-6 text-sm lg:text-base">
            Our online catalogue showcases the variety of products we carry. Please
            note availability and pricing vary by depot and change daily. For
            latest offers, visit your local Dhamecha depot.
          </Typography>
        </SplitTextReveal>
      </div>


      {/* Loading State */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-x-5 lg:gap-y-[30px]">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={`skeleton-${index}`}
              className="animate-pulse bg-gray-200 rounded-lg h-[250px] lg:h-[280px]"
            />
          ))}
        </div>
      ) : products.length === 0 ? (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-16 lg:py-20">
          <Typography variant="h3" className="text-grey-60 mb-2 text-center">
            No products found
          </Typography>
          <Typography variant="body-s" className="text-grey-40 text-center">
            Try selecting a different category or subcategory
          </Typography>
        </div>
      ) : (
        /* Products Grid */
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-x-5 lg:gap-y-[30px]">
          {products.map((product, index) => (
            <FadeInReveal
              delay={index * 0.05}
              key={`product-${product.productCode || index}`}
            >
              <ProductDetailCard
                productCode={product.productCode}
                imageUrl={product.imageUrl}
                description={product.description}
                packageDescription={product.packageDescription}
                promotionName={product.promotionName}
                unitOfSelling={product.unitOfSelling}
              />
            </FadeInReveal>
          ))}
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <>
          {/* Mobile Pagination - Previous/Next Buttons */}
          <FadeInReveal className="lg:hidden mt-8">
            <div className="flex flex-col items-center gap-4">
              {/* Page Info */}
              <Typography variant="body-s" className="text-grey-60">
                Page {currentPage} of {totalPages}
              </Typography>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-center gap-3 w-full">
                <Button
                  title="Previous"
                  normalButton
                  onClick={handlePrevious}
                  disabled={currentPage === 1}
                  className={clsx(
                    "!px-6 !py-3 flex-1 max-w-[150px]",
                    currentPage === 1 && "opacity-50 cursor-not-allowed"
                  )}
                />
                <Button
                  title="Next"
                  normalButton
                  onClick={handleNext}
                  disabled={currentPage === totalPages}
                  className={clsx(
                    "!px-6 !py-3 flex-1 max-w-[150px]",
                    currentPage === totalPages && "opacity-50 cursor-not-allowed"
                  )}
                />
              </div>
            </div>
          </FadeInReveal>

          {/* Desktop Pagination - Full numbered pagination */}
          <FadeInReveal className="hidden lg:block w-full md:w-[70%] lg:w-[60%] mx-auto mt-8 lg:mt-14">
            <ResponsivePagination
              total={totalPages}
              current={currentPage}
              onPageChange={onPageChange}
              previousLabel={
                <span className="flex items-center gap-x-1 text-violet-40">
                  <ChevronLeft color="#6D52AD" size={20} />
                  <span className="hidden sm:inline">Previous</span>
                </span>
              }
              nextLabel={
                <span className="flex items-center gap-x-1 text-violet-40">
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight color="#6D52AD" size={20} />
                </span>
              }
            />
          </FadeInReveal>
        </>
      )}
    </div>
  );
}