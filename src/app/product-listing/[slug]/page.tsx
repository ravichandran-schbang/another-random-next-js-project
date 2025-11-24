import ProductListingInner from "@/app/components/ProductListingInner/ProductListingInner";
import React from "react";
import { getDataBySlug } from "@/utils/page.fetch";
import DownloadAppImage from "@/app/components/downloadAppImage";

interface pageProps {
    params: {
        slug: string;
    }
}

export default async function page({ params }: pageProps) {
    const resolvedParams = await params;
    // console.log("Category slug from URL:", resolvedParams.slug);

    const categoryName = resolvedParams.slug
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

    // console.log("Category name:", categoryName);
    const data = await getDataBySlug('/page/by-slug/products-by-category');
    const {
        section_one,
        section_two,
    } = data;
    return (
        <div className="mt-[160px]">
            <ProductListingInner leftAccordData={section_one.product_categories} productCardData={section_one.products} selectedCategory={categoryName} />

            {section_two ? (
                <div className="!pt-[40px] lg:!pt-[60px]">
                    <DownloadAppImage data={section_two} />
                </div>
            ) : null}
        </div>
    );
}