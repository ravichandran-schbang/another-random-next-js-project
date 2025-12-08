
"use client";
import React, { useState, useEffect } from "react";
import Accordion from "../Accordion";
import clsx from "clsx";
import { getCategorySlug } from "@/utils/productApi.fetch";
import type { ProductCategory } from "@/types/products/InnerProductCatAccordian.type";
import Typography from "../typography";

interface LeftAccordionProps {
  categories: ProductCategory[];
  activeMainCategory: string;
  activeSubCategory: string;
  initialCategorySlug: string;
  onMainCategoryChange: (categoryName: string) => void;
  onSubCategoryChange: (subCategoryName: string) => void;
}

export default function LeftAccordion({
  categories,
  activeMainCategory,
  activeSubCategory,
  initialCategorySlug,
  onMainCategoryChange,
  onSubCategoryChange,
}: LeftAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Auto-expand the accordion that matches the initial slug on mount
  useEffect(() => {
    if (initialCategorySlug && categories.length > 0) {
      const index = categories.findIndex(
        (cat) =>
          cat.slug === initialCategorySlug ||
          getCategorySlug(cat.data.category.categoryName) === initialCategorySlug
      );
      if (index !== -1) {
        setOpenIndex(index);
      }
    }
  }, [initialCategorySlug, categories]);

  // Handle accordion toggle
  const handleAccordionToggle = (index: number, categoryName: string) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
      onMainCategoryChange(categoryName);
    }
  };

  // Handle subcategory click
  const handleSubCategoryClick = (
    categoryName: string,
    subCategoryName: string
  ) => {
    // Ensure the main category is set when clicking subcategory
    if (activeMainCategory !== categoryName) {
      onMainCategoryChange(categoryName);
    }
    onSubCategoryChange(subCategoryName);
  };

  return (
    <div className="hidden lg:block w-[22%] min-w-[220px] sticky top-[20px] h-fit pb-10">
      <Typography variant="body-m" className="!font-semibold mb-3 text-[var(--color-grey-60)]">Product Categories</Typography>

      {categories?.map((category, index) => {
        const categoryName = category.data.category.categoryName;
        const isActiveCategory = activeMainCategory === categoryName;

        // Add "All" option at the beginning of subcategories
        const subCategoriesWithAll = [
          { subcategoryName: "All", subcategoryId: -1 },
          ...(category.data.subCategory || []),
        ];

        return (
          <div key={`accordion-${category.slug || index}`}>
            <Accordion
              title={categoryName}
              isOpen={openIndex === index}
              onToggle={() => handleAccordionToggle(index, categoryName)}
            >
              <div
                className={clsx(
                  "pl-2  transition-colors",
                )}
              >
                {subCategoriesWithAll.map((subCat, subIndex) => (
                  <Typography
                    variant="body-m"
                    className={clsx(
                      "pb-3 cursor-pointer text-sm transition-colors duration-200",
                      activeSubCategory === subCat.subcategoryName &&
                        isActiveCategory
                        ? "text-[var(--color-violet-80)] !font-semibold"
                        : "text-[var(--color-grey-40)] opacity-[0.8] hover:text-[var(--color-violet-80)]"
                    )}
                    key={`subcategory-${subCat.subcategoryId ?? subIndex}`}
                    onClick={() =>
                      handleSubCategoryClick(categoryName, subCat.subcategoryName)
                    }
                  >
                    {subCat.subcategoryName}
                  </Typography>
                ))}
              </div>
            </Accordion>
          </div>
        );
      })}
    </div>
  );
}