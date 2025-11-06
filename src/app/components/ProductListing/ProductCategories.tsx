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
      }>
    }

  }>
}

interface ProductCatProps {
  data?: ProductCategoriesData;
}

const ProductCategories: React.FC<ProductCatProps> = ({ data }) => {
  // Flatten all categories and subcategories into a single array
  const allCategories = React.useMemo(() => {
    if (!data?.product_categories) return [];

    const items: Array<{ name: string; image: string }> = [];

    data.product_categories.forEach(item => {

      items.push({
        name: item.data.category.categoryName,
        image: item.data.category.imageFileName || '/images/DefaultImage.png',
      });


      // item.data.subCategory.forEach(sub => {
      //   items.push({
      //     name: sub.subcategoryName,
      //     image: sub.imageFileName
      //   });
      // });
    });

    return items;
  }, [data?.product_categories]);

  return (
    <div className="w-full ">
      <div className="w-full">
        <Typography variant="h3" className="">
          {data?.title || ''}
        </Typography>
        <Typography variant="body-m" className="mt-4">
          {data?.sub_title || ''}
        </Typography>
      </div>
      <div className="w-full grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 lg:gap-[35px] gap-y-[48px] mt-10 lg:mt-[48px]">
        {allCategories.map((item, index) => (
          <div
            className=" rounded-[16px] flex flex-col items-center justify-start text-center"
            key={index}
          >
            <div className="bg-violet-5 h-[100px] md:h-[185px] w-full rounded-[16.8px] lg:rounded-[26px]">
              <Image
                src={item.image || '/images/DefaultImage.png'}
                width={184}
                height={184}
                alt={item.name}
                className="w-full h-full object-contain"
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
}

export default ProductCategories;
