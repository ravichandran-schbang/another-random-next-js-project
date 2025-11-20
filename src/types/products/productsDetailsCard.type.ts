
export interface ProductDetailCardProps {
    productCode: number;
    imageUrl: string | null;
    description: string | null;
    packageDescription: string;
    promotionName: string | null;
    unitOfSelling?: number;
    categoryName?: string;
    subcategoryName?: string;
}

export interface ProductsSection {
    data: ProductDetailCardProps[];
}