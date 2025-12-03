'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Typography from '../typography';

interface Product {
    id: number;
    productId: string;
    productCode: string;
    description: string;
    imageUrl?: string;
    packageDescription?: string;
    unitOfSelling?: string;
    categoryName?: string;
    mainCategoryName?: string;
    promotion?: boolean;
    promotionName?: string;
}

interface SearchSuggestionsProps {
    query: string;
    isOpen: boolean;
    onClose: () => void;
    onSelectProduct?: (product: Product) => void;
    zIndex?: number;
}

const SearchSuggestions: React.FC<SearchSuggestionsProps> = ({
    query,
    isOpen,
    onClose,
    onSelectProduct,
    zIndex = 50
}) => {
    const [suggestions, setSuggestions] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Debounced search function
    const searchProducts = useCallback(async (searchQuery: string) => {
        if (searchQuery.length < 2) {
            setSuggestions([]);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `/api/products/search?page=1&pageSize=5&query=${encodeURIComponent(searchQuery)}`
            );

            if (!response.ok) {
                throw new Error('Failed to fetch suggestions');
            }

            const result = await response.json();

            // Handle the actual API response structure
            if (result.data && Array.isArray(result.data)) {
                setSuggestions(result.data);
            } else {
                setSuggestions([]);
            }
        } catch (_err) {
            setError('Failed to load suggestions');
            setSuggestions([]);
        } finally {
            setLoading(false);
        }
    }, []);

    // Debounce the search
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (query && isOpen) {
                searchProducts(query);
            } else {
                setSuggestions([]);
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [query, isOpen, searchProducts]);

    // Handle click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    const handleProductClick = (product: Product) => {
        if (onSelectProduct) {
            onSelectProduct(product);
        }
        // Navigate with both query and selected product ID
        router.push(`/search?q=${encodeURIComponent(product.description)}&productId=${product.productId}`);
        onClose();
    };

    const handleViewAllResults = () => {
        router.push(`/search?q=${encodeURIComponent(query)}`);
        onClose();
    };

    if (!isOpen || !query) return null;

    return (
        <div
            ref={dropdownRef}
            className="absolute top-full left-0 right-0 mt-1 bg-white border border-grey-10 rounded-lg shadow-xl overflow-hidden"
            style={{
                zIndex: zIndex,
                maxHeight: 'calc(100vh - 200px)',
                overflowY: 'auto'
            }}
        >
            {loading && (
                <div className="p-4 text-center text-grey-40">
                    <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-violet-80"></div>
                    <p className="mt-2 text-sm">Searching...</p>
                </div>
            )}

            {!loading && error && (
                <div className="p-4 text-center text-grey-40">
                    <p className="text-sm">{error}</p>
                </div>
            )}

            {!loading && !error && suggestions.length === 0 && query.length >= 2 && (
                <div className="p-8 text-center">
                    <svg
                        className="w-16 h-16 mx-auto text-grey-20 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                    <p className="text-grey-60 font-medium mb-2">No products found</p>
                    <p className="text-grey-40 text-sm">
                        Try searching with different keywords
                    </p>
                </div>
            )}

            {!loading && !error && suggestions.length > 0 && (
                <>
                    <div className="py-2 bg-white">
                        {suggestions.map((product) => (
                            <button
                                key={product.id}
                                onClick={() => handleProductClick(product)}
                                className="w-full px-4 py-3 hover:bg-grey-5 flex items-center space-x-3 transition-colors cursor-pointer"
                            >
                                {product.imageUrl && (
                                    <div className="w-[36px] h-[36px] p-2 flex-shrink-0 relative bg-white">
                                        <Image
                                            src={product.imageUrl}
                                            alt={product.description}
                                            width={48}
                                            height={48}
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                            }}
                                        />
                                    </div>
                                )}
                                <div className="flex-1 text-left">
                                    <Typography variant='body-m' className='line-clamp-1 text-foreground'>
                                        {product.description}
                                    </Typography>
                                    <div className="flex items-center gap-2 text-xs text-grey-40">
                                        {product.categoryName && (
                                            <span>{product.categoryName}</span>
                                        )}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* View All Results Button */}
                    <div className="border-t border-grey-10 bg-white">
                        <button
                            onClick={handleViewAllResults}
                            className="w-full px-4 py-3 text-center text-[var(--color-violet-40)] hover:text-[var(--color-violet-80)] hover:bg-[var(--color-violet-10)] transition-colors flex items-center justify-center space-x-2 cursor-pointer"
                        >
                            <span className="text-sm font-medium">
                                View all results for &quot;{query}&quot;
                            </span>
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default SearchSuggestions;