export interface SubCategory {
    categoryId?: number;
    subcategoryId?: number;
    subcategoryName: string;
}

export interface CategoryData {
    category: {
        categoryName: string;
    };
    subCategory: SubCategory[];
}

export interface ProductCategory {
    name: string;
    slug: string;
    data: CategoryData;
}

export interface ProductCatAccordianData {
    data: ProductCategory[];
}