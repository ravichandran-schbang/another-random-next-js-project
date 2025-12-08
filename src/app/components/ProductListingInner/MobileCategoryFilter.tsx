"use client";
import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import type { ProductCategory, SubCategory } from "@/types/products/InnerProductCatAccordian.type";
import { SplitTextReveal } from "../ScrollReveal";
import Typography from "../typography";

interface MobileCategoryFilterProps {
    categories: ProductCategory[];
    activeMainCategory: string;
    activeSubCategory: string;
    subCategories: SubCategory[];
    onMainCategoryChange: (categoryName: string) => void;
    onSubCategoryChange: (subCategoryName: string) => void;
}

export default function MobileCategoryFilter({
    categories,
    activeMainCategory,
    activeSubCategory,
    subCategories,
    onMainCategoryChange,
    onSubCategoryChange,
}: MobileCategoryFilterProps) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [showAllSubcategories, setShowAllSubcategories] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // Number of subcategories to show initially
    const INITIAL_VISIBLE_COUNT = 4;

    // Subcategory tabs including "All"
    const allTabs = [
        { subcategoryName: "All", subcategoryId: -1 },
        ...subCategories,
    ];

    // Visible tabs based on showAllSubcategories state
    const visibleTabs = showAllSubcategories
        ? allTabs
        : allTabs.slice(0, INITIAL_VISIBLE_COUNT);

    const remainingCount = allTabs.length - INITIAL_VISIBLE_COUNT;

    // Handle category selection from dropdown
    const handleCategorySelect = (categoryName: string) => {
        onMainCategoryChange(categoryName);
        setIsDropdownOpen(false);
        setShowAllSubcategories(false); // Reset subcategory view
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };

        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsDropdownOpen(false);
            }
        };

        if (isDropdownOpen) {
            document.addEventListener("mousedown", handleClickOutside);
            document.addEventListener("keydown", handleEscape);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [isDropdownOpen]);

    return (
        <div className="lg:hidden">
            {/* Main Category Dropdown */}
            <div ref={dropdownRef} className="relative mb-4">
                {/* Dropdown Trigger */}
                <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className={clsx(
                        "w-full flex items-center justify-between px-4 py-3 bg-white border rounded-lg transition-all",
                        isDropdownOpen
                            ? "border-violet-80 ring-1 ring-violet-80"
                            : "border-gray-200"
                    )}
                >
                    <span className="text-base font-medium text-grey-80">
                        {activeMainCategory || "Select Category"}
                    </span>
                    <ChevronDown
                        size={20}
                        className={clsx(
                            "text-gray-500 transition-transform duration-200",
                            isDropdownOpen && "rotate-180"
                        )}
                    />
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-lg shadow-lg z-20 overflow-hidden">
                        {/* Dropdown Header */}
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
                            <span className="text-violet-80">✦</span>
                            <h3 className="text-base font-semibold text-violet-80">
                                Product Category
                            </h3>
                        </div>

                        {/* Category List */}
                        <div className="max-h-[300px] overflow-y-auto">
                            {categories.map((category, index) => {
                                const categoryName = category.data.category.categoryName;
                                const isActive = activeMainCategory === categoryName;

                                return (
                                    <button
                                        key={category.slug || index}
                                        onClick={() => handleCategorySelect(categoryName)}
                                        className={clsx(
                                            "w-full text-left px-4 py-3 border-b border-gray-100 last:border-b-0 transition-colors",
                                            isActive
                                                ? "bg-violet-50 text-violet-80 font-medium"
                                                : "text-grey-80 hover:bg-gray-50"
                                        )}
                                    >
                                        {categoryName}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>

            <div className="lg:hidden mb-5">
                <SplitTextReveal splitType="words" stagger={0.02}>
                    <Typography variant="body-s" className="text-grey-60 pt-2 pb-4 lg:pb-6 text-sm lg:text-base">
                        Our online catalogue showcases the variety of products we carry. Please
                        note availability and pricing vary by depot and change daily. For
                        latest offers, visit your local Dhamecha depot.
                    </Typography>
                </SplitTextReveal>
            </div>

            {/* Subcategory Horizontal Tabs */}
            <div className="mb-6">
                <div
                    ref={scrollContainerRef}
                    className="flex flex-wrap gap-4 pb-2"
                >
                    {visibleTabs.map((tab) => (
                        <button
                            key={tab.subcategoryId ?? tab.subcategoryName}
                            onClick={() => onSubCategoryChange(tab.subcategoryName)}
                            className={clsx(
                                "px-6 py-2 rounded-full text-body-m transition-all whitespace-nowrap",
                                activeSubCategory === tab.subcategoryName
                                    ? "bg-[var(--color-violet-80)] text-white !font-medium"
                                    : "bg-[var(--color-violet-5)] hover:bg-[var(--color-violet-10)]"
                            )}
                        >
                            {tab.subcategoryName}
                        </button>
                    ))}

                    {/* Show More Button */}
                    {!showAllSubcategories && remainingCount > 0 && (
                        <button
                            onClick={() => setShowAllSubcategories(true)}
                            className="px-4 py-2 rounded-full text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-all whitespace-nowrap"
                        >
                            + {remainingCount} More
                        </button>
                    )}

                    {/* Show Less Button */}
                    {showAllSubcategories && remainingCount > 0 && (
                        <button
                            onClick={() => setShowAllSubcategories(false)}
                            className="px-4 py-2 rounded-full text-sm font-medium bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition-all whitespace-nowrap"
                        >
                            Show Less
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}