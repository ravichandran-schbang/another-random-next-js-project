
import type { ProductCategory } from "@/types/products/InnerProductCatAccordian.type";
import type { ProductDetailCardProps } from "@/types/products/productsDetailsCard.type";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL;
const API_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

export interface ProductsResponse {
    data: ProductDetailCardProps[];
    meta: {
        pagination: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
        };
    };
}

export interface CategoryImage {
    alternativeText: string | null;
    url: string;
    ext: string;
    mime: string;
}

export interface ProductCategoryImageData {
    product_category: string;
    slug: string;
    category_image_mobile: CategoryImage | null;
    category_image_desktop: CategoryImage | null;
}

export interface ProductCategoryImagesResponse {
    data: ProductCategoryImageData[];
}

// Common headers for all API requests
const getHeaders = (): HeadersInit => {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    if (API_TOKEN) {
        headers['Authorization'] = `Bearer ${API_TOKEN}`;
    }

    return headers;
};

// Fetch product category images
export async function getProductCategoryImages(params?: {
    page?: number;
    pageSize?: number;
}): Promise<ProductCategoryImagesResponse> {
    const { page = 1, pageSize = 10 } = params || {};

    const url = `${BASE_URL}/product-category-images?sort=product_category:asc&pagination[pageSize]=${pageSize}&pagination[page]=${page}&status=published&populate[category_image_mobile][fields][1]=alternativeText&populate[category_image_mobile][fields][2]=url&populate[category_image_mobile][fields][3]=ext&populate[category_image_mobile][fields][4]=mime&populate[category_image_desktop][fields][1]=alternativeText&populate[category_image_desktop][fields][2]=url&populate[category_image_desktop][fields][3]=ext&populate[category_image_desktop][fields][4]=mime`;

    try {
        if (!BASE_URL) {
            console.error("BASE_URL is undefined. Check your .env");
            return { data: [] };
        }

        const response = await fetch(url, {
            method: 'GET',
            headers: getHeaders(),
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("API Error:", errorData);
            throw new Error(`Failed to fetch category images: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching category images:", error);
        return { data: [] };
    }
}

// Fetch all product categories
export async function getAllProductCategories(): Promise<ProductCategory[]> {
    const url = `${BASE_URL}/product-categories`;

    try {
        if (!BASE_URL) {
            console.error("BASE_URL is undefined. Check your .env");
            return [];
        }

        const response = await fetch(url, {
            method: 'GET',
            headers: getHeaders(),
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("API Error:", errorData);
            throw new Error(`Failed to fetch categories: ${response.status}`);
        }

        const data = await response.json();
        return data.data || data;
    } catch (error) {
        console.error("Error fetching categories:", error);
        return [];
    }
}

// Fetch products with filters
export async function getProducts(params: {
    page?: number;
    pageSize?: number;
    mainCategoryName?: string;
    categoryName?: string;
}): Promise<ProductsResponse> {
    const { page = 1, pageSize = 20, mainCategoryName, categoryName } = params;

    let url = `${BASE_URL}/products?pagination[pageSize]=${pageSize}&pagination[page]=${page}&status=published&sort[0]=description:asc`;

    if (mainCategoryName) {
        url += `&filters[mainCategoryName][$eq]=${encodeURIComponent(mainCategoryName)}`;
    }

    if (categoryName && categoryName !== "All") {
        url += `&filters[categoryName][$eq]=${encodeURIComponent(categoryName)}`;
    }

    try {
        if (!BASE_URL) {
            console.error("BASE_URL is undefined.");
            return {
                data: [],
                meta: { pagination: { page: 1, pageSize: 20, pageCount: 0, total: 0 } },
            };
        }

        const response = await fetch(url, {
            method: 'GET',
            headers: getHeaders(),
            next: { revalidate: 300 },
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("API Error:", errorData);
            throw new Error(`Failed to fetch products: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching products:", error);
        return {
            data: [],
            meta: { pagination: { page: 1, pageSize: 20, pageCount: 0, total: 0 } },
        };
    }
}

// Helper functions remain the same
export function getCategorySlug(categoryName: string | null | undefined): string {
    if (!categoryName) return "category";
    return categoryName
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/&/g, "and")
        .replace(/[^a-z0-9-]/g, "");
}

export function findCategoryBySlug(
    categories: ProductCategory[],
    slug: string
): ProductCategory | undefined {
    return categories.find(
        (cat) =>
            cat.slug === slug ||
            getCategorySlug(cat.data.category.categoryName) === slug
    );
}