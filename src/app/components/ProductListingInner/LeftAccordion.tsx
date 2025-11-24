"use client";
import React, { useState, useEffect } from "react";
import Accordion from "../Accordion";
import clsx from "clsx";
import type { ProductCatAccordianData } from "@/types/products/InnerProductCatAccordian.type"

interface LeftAccordionProps {
  data: ProductCatAccordianData;
  activeCategory: string;
  selectedSubCategories: string[];
  onSubCategoryToggle: (subcategory: string) => void;
  onMainCategoryChange: (category: string) => void;
}

export default function LeftAccordion({
  data,
  activeCategory,
  selectedSubCategories,
  onSubCategoryToggle,
  onMainCategoryChange
}: LeftAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    // Find matching accordion category
    const index = data?.product_categories?.findIndex(
      (item) => item.name.toLowerCase() === activeCategory.toLowerCase()
    );

    if (index !== -1) setOpenIndex(index);
  }, [activeCategory, data]);

  const handleAccordionToggle = (index: number, categoryName: string) => {
    const newIndex = openIndex === index ? null : index;
    setOpenIndex(newIndex);

    if (newIndex !== null) {
      onMainCategoryChange(categoryName);
    }
  };

  return (
    <div className="w-[20%] sticky top-[160px] h-full pb-10">
      <h3 className="text-lg font-semibold mb-4 text-grey-80">Filter by Category</h3>

      {data?.product_categories?.map((item, index) => (
        <div key={"accordion" + index} className="mb-2">
          <Accordion
            title={item.name}
            isOpen={openIndex === index}
            onToggle={() => handleAccordionToggle(index, item.name)}
          >
            <div className="space-y-2">
              {item.data?.subCategory.map((subCat, index2) => {
                const isSelected = selectedSubCategories.includes(subCat.subcategoryName);

                return (
                  <label
                    key={index2}
                    className="flex items-center gap-2 cursor-pointer hover:text-violet-60 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onSubCategoryToggle(subCat.subcategoryName)}
                      className="w-4 h-4 rounded border-grey-40 text-violet-60 focus:ring-violet-60 cursor-pointer"
                    />
                    <span className={clsx(
                      "text-sm",
                      isSelected ? "text-violet-60 font-medium" : "text-grey-60"
                    )}>
                      {subCat.subcategoryName}
                    </span>
                  </label>
                );
              })}
            </div>
          </Accordion>
        </div>
      ))}

      {/* Clear filters button */}
      {selectedSubCategories.length > 0 && (
        <button
          onClick={() => selectedSubCategories.forEach(cat => onSubCategoryToggle(cat))}
          className="mt-4 text-sm text-violet-60 hover:text-violet-80 underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}