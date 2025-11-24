export interface ProductCatAccordianData {
    product_categories: Array<{
        name: string;
        slug: string;
        data: {
            category: {
                categoryName: string;
            };
            subCategory: Array<{
                subcategoryName: string;
            }>;
        };
    }>;
}