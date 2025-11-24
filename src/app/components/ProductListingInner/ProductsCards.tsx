"use client";
import React, { useState, useEffect } from "react";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx"; // Add this import
import Typography from "../typography";
import { FadeInReveal, SplitTextReveal } from "../ScrollReveal";
import ProductDetailCard from "@/app/components/ProductDetailCard";
import type { ProductDetailCardProps } from "@/types/products/productsDetailsCard.type"

interface ProductCardsDetailsProps {
  data: ProductDetailCardProps[];
  activeCategory: string;
  activeSubCategories: string[];
  totalCount: number;
}

export default function ProductsCards({
  data,
  activeCategory,
  activeSubCategories,
  totalCount
}: ProductCardsDetailsProps) {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 15; // Adjust as needed

  // Calculate pagination
  const totalPages = Math.ceil(data.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = data.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, activeSubCategories]);

  // Build breadcrumb text
  const getBreadcrumb = () => {
    const parts = ['Products', activeCategory];
    if (activeSubCategories.length === 1) {
      parts.push(activeSubCategories[0]);
    } else if (activeSubCategories.length > 1) {
      parts.push('Multiple Categories');
    }
    return parts;
  };

  const breadcrumbParts = getBreadcrumb();

  return (
    <div className="w-[75%] mb-[120px]">
      <div>
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-1">
          {breadcrumbParts.map((part, index) => (
            <React.Fragment key={index}>
              <span className={clsx(
                "text-base font-inter",
                index === breadcrumbParts.length - 1
                  ? "text-violet-80 font-medium"
                  : "text-grey-20"
              )}>
                {part}
                {index === breadcrumbParts.length - 1 && ` (${totalCount})`}
              </span>
              {index < breadcrumbParts.length - 1 && (
                <span className="text-grey-20">/</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <SplitTextReveal splitType="words" stagger={0.02}>
          <Typography variant="body-s" className="text-grey-60 pt-2 pb-6">
            Our online catalogue showcases the variety of products we carry.
            Please note availability and pricing vary by depot and change daily.
            For latest offers, visit your local Dhamecha depot.
          </Typography>
        </SplitTextReveal>
      </div>

      {/* No results message */}
      {currentProducts.length === 0 ? (
        <div className="text-center py-20">
          <Typography variant="h3" className="text-grey-40 mb-2">
            No products found
          </Typography>
          <Typography variant="body-m" className="text-grey-60">
            Try adjusting your filters to see more results
          </Typography>
        </div>
      ) : (
        <>
          {/* Products Grid */}
          <div className="w-full grid grid-cols-3 xl:grid-cols-5 gap-4">
            {currentProducts.map((product, productIndex) => (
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

          {/* Pagination */}
          {totalPages > 1 && (
            <FadeInReveal className="w-[96%] md:w-[60%] mx-auto md:mt-14 hidden md:block">
              <ResponsivePagination
                total={totalPages}
                current={currentPage}
                onPageChange={(page) => setCurrentPage(page)}
                previousLabel={
                  <span className="flex items-center gap-x-1 text-violet-40">
                    <ChevronLeft color="#6D52AD" />
                    Previous
                  </span>
                }
                nextLabel={
                  <span className="flex items-center gap-x-1 text-violet-40">
                    Next
                    <ChevronRight color="#6D52AD" />
                  </span>
                }
              />
            </FadeInReveal>
          )}
        </>
      )}
    </div>
  );
}