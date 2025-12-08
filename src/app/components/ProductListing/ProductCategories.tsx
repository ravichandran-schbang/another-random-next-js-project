import React from "react";
import Typography from "../typography";
import Image from "next/image";

interface ProductCategoriesData {
  title: string;
  sub_title: string;
  product_categories: Array<{
    name: string;
    slug: string;
    data: {
      category: {
        categoryName: string;
        imageFileName: string;
      };
      subCategory: Array<{
        subcategoryName: string;
        imageFileName: string;
      }>;
    };
  }>;
}

// New interface for the category images API response
interface CategoryImage {
  alternativeText: string | null;
  url: string;
  ext: string;
  mime: string;
}

interface ProductCategoryImageData {
  product_category: string;
  slug: string;
  category_image_mobile: CategoryImage | null;
  category_image_desktop: CategoryImage | null;
}

interface ProductCategoryImagesResponse {
  data: ProductCategoryImageData[];
}

interface ProductCatProps {
  data?: ProductCategoriesData;
  categoryImages?: ProductCategoryImagesResponse;
}

const ProductCategories: React.FC<ProductCatProps> = ({ data, categoryImages }) => {
  // Create a map of category images by product_category name (lowercase) for easy lookup
  const categoryImageMap = React.useMemo(() => {
    if (!categoryImages?.data) return new Map<string, ProductCategoryImageData>();

    const map = new Map<string, ProductCategoryImageData>();
    categoryImages.data.forEach(item => {
      if (item.product_category) {
        map.set(item.product_category.toLowerCase().trim(), item);
      }
    });
    return map;
  }, [categoryImages]);

  const allCategories = React.useMemo(() => {
    if (!data?.product_categories) return [];

    const items: Array<{
      name: string;
      imageMobile: string;
      imageDesktop: string;
      altText: string;
    }> = [];

    data.product_categories.forEach(item => {
      const categoryName = item.data.category.categoryName?.toLowerCase().trim();
      const imageData = categoryImageMap.get(categoryName);

      items.push({
        name: item.data.category.categoryName,
        imageMobile: imageData?.category_image_mobile?.url || '/images/DefaultImage.png',
        imageDesktop: imageData?.category_image_desktop?.url || '/images/DefaultImage.png',
        altText: imageData?.category_image_desktop?.alternativeText || item.data.category.categoryName,
      });
    });

    return items;
  }, [data?.product_categories, categoryImageMap]);

  return (
    <div className="w-full">
      <div className="w-full">
        <Typography variant="h3" className="">
          {data?.title || ''}
        </Typography>
        <Typography variant="body-m" className="mt-4">
          {data?.sub_title || ''}
        </Typography>
      </div>
      <div className="w-full grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-2 lg:gap-[35px] gap-y-[48px] mt-10 lg:mt-[48px]">
        {allCategories.map((item, index) => (
          <div
            className="rounded-[16px] flex flex-col items-center justify-start text-center hover:text-[var(--color-violet-40)]"
            key={index}
          >
            <div className="bg-[var(--color-violet-5)] h-[100px] md:h-[185px] w-full rounded-[16.8px] lg:rounded-[26px] cursor-pointer hover:bg-[var(--color-violet-10)]">
              {/* Mobile Image */}
              <Image
                src={item.imageMobile}
                width={184}
                height={184}
                alt={item.altText}
                className="w-full h-full object-contain lg:hidden"
              />
              {/* Desktop Image */}
              <Image
                src={item.imageDesktop}
                width={184}
                height={184}
                alt={item.altText}
                className="w-full h-full object-contain hidden lg:block"
              />
            </div>

            <Typography variant="body-l" className="mt-[3px] !font-medium hidden lg:block">
              {item.name}
            </Typography>
            <Typography variant="body-xs" className="mt-[3px] !font-medium lg:hidden">
              {item.name}
            </Typography>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCategories;