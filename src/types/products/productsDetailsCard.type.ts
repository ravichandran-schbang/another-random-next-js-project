
export interface ProductDetailCardProps {
    productCode?: number;
    imageUrl?: string | null;
    description?: string | null;
    packageDescription?: string;
    unitOfSelling?: number;
    promotionName?: string | null;
    categoryName?: string | null;
    subcategoryName?: string | null;
    mainCategoryName?: string | null;
}

export interface ProductsSection {
    data: ProductDetailCardProps[];
}