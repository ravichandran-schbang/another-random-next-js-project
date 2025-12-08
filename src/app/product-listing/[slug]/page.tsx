import ProductListingInner from "@/app/components/ProductListingInner/ProductListingInner";
import React from "react";
import { getDataBySlug } from "@/utils/page.fetch";
import DownloadAppImage from "@/app/components/downloadAppImage";
import { getAllProductCategories, findCategoryBySlug } from "@/utils/productApi.fetch";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProductListingPage({ params }: PageProps) {
    const { slug } = await params;
    const pageData = await getDataBySlug("/page/by-slug/products-by-category");
    const categories = await getAllProductCategories();

    // Find the active category based on slug
    const activeCategory = findCategoryBySlug(categories, slug);

    const { section_two } = pageData;

    return (
        <div className="min-h-screen mt-[105px] lg:mt-[125px] overflow-hidden">
            <div className="custom-container mx-auto !pt-[18px] lg:!pt-[15px] !pb-[40px] lg:!pb-[60px]">
                <ProductListingInner
                    categories={categories}
                    initialCategorySlug={slug}
                    initialCategoryName={activeCategory?.data.category.categoryName || ""}
                />
            </div>

            {section_two ? (
                <div className="!pt-[0px] lg:!pt-[0px]">
                    <DownloadAppImage data={section_two} />
                </div>
            ) : null}
        </div>
    );
}