'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductDetailCard from "../ProductDetailCard";
import Typography from '../typography';
import Button from '@/app/components/ui/buttonAnimation'

interface Product {
    id: number;
    productId: string;
    productCode: number;
    description: string | null;
    imageUrl?: string | null;
    packageDescription?: string;
    unitOfSelling?: number;
    categoryName?: string | null;
    mainCategoryName?: string;
    promotion?: boolean;
    promotionName?: string | null;
}

interface ApiResponse {
    data: Product[];
    meta: {
        pagination: {
            page: number;
            pageSize: number;
            pageCount: number;
            total: number;
        };
        query: string;
        processingTime: number;
    };
}

interface SearchResultsProps {
    initialQuery?: string;
}

const SearchResults: React.FC<SearchResultsProps> = ({ initialQuery = '' }) => {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || initialQuery;

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const pageSize = 20;

    const fetchSearchResults = useCallback(async (searchQuery: string, pageNum: number) => {
        if (!searchQuery) {
            setProducts([]);
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `/api/products/search?page=${pageNum}&pageSize=${pageSize}&query=${encodeURIComponent(searchQuery)}`
            );

            if (!response.ok) {
                throw new Error('Failed to fetch search results');
            }

            const result: ApiResponse = await response.json();

            // Handle the actual API response structure
            setProducts(result.data || []);
            setTotalResults(result.meta?.pagination?.total || 0);
            setTotalPages(result.meta?.pagination?.pageCount || 0);
        } catch (err) {
            setError('Failed to load search results. Please try again.');
            setProducts([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (query) {
            fetchSearchResults(query, page);
        }
    }, [query, page, fetchSearchResults]);

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const renderPagination = () => {
        if (totalPages <= 1) return null;

        const maxVisiblePages = 3;
        let startPage = Math.max(1, page - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        return (
            <div className="flex items-center justify-center space-x-2 mt-8">
                {/* Previous Button */}
                <button
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                    className="group  px-3 py-2 flex gap-1 items-center text-body-m text-[var(--color-violet-40)] hover:text-[var(--color-violet-80)] hover:bg-[var(--color-violet-5)] rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--color-violet-40)]"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="transition-transform duration-200 group-hover:-translate-x-0.5"
                    >
                        <path
                            d="M15 19.5L7.5 12L15 4.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span>Previous</span>
                </button>


                {/* First page + ellipsis */}
                {startPage > 1 && (
                    <>
                        <button
                            onClick={() => handlePageChange(1)}
                            className="hidden w-10 h-10 lg:flex items-center justify-center text-sm font-medium text-grey-60 hover:bg-[var(--color-violet-10)] hover:text-[var(--color-violet-80)] rounded-full transition-all duration-200"
                        >
                            1
                        </button>
                        {startPage > 2 && (
                            <span className="text-grey-40 px-1">...</span>
                        )}
                    </>
                )}

                {/* Page Numbers */}
                {Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i).map((pageNum) => (
                    <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`hidden w-10 h-10 lg:flex items-center justify-center text-sm font-medium rounded-full transition-all duration-200 ${pageNum === page
                            ? 'bg-[var(--color-violet-40)] text-white hover:bg-[var(--color-violet-60)] transform scale-110'
                            : 'text-grey-60 hover:bg-[var(--color-violet-10)] hover:text-[var(--color-violet-80)] hover:scale-105'
                            }`}
                    >
                        {pageNum}
                    </button>
                ))}

                {/* Last page + ellipsis */}
                {endPage < totalPages && (
                    <>
                        {endPage < totalPages - 1 && (
                            <span className="hidden text-grey-40 px-1">...</span>
                        )}
                        <button
                            onClick={() => handlePageChange(totalPages)}
                            className="hidden w-10 h-10 lg:flex items-center justify-center text-sm font-medium text-grey-60 hover:bg-[var(--color-violet-10)] hover:text-[var(--color-violet-80)] rounded-full transition-all duration-200"
                        >
                            {totalPages}
                        </button>
                    </>
                )}

                {/* Next Button */}
                <button
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === totalPages}
                    className=" group px-3 py-2 text-body-m flex gap-1 items-center text-[var(--color-violet-40)] hover:text-[var(--color-violet-80)] hover:bg-[var(--color-violet-5)] rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--color-violet-40)]"
                >
                    <span>Next</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                        <path
                            d="M9 4.5L16.5 12L9 19.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>

            </div>
        );
    };

    if (!query) {
        return (
            <div className="custom-container mx-auto px-4 py-8">
                <div className="text-center py-16">
                    <svg
                        className="w-20 h-20 mx-auto text-grey-20 mb-4"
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
                    <h2 className="text-2xl font-semibold text-grey-80 mb-2">Start your search</h2>
                    <p className="text-grey-60">Enter a search term to find products</p>
                </div>
            </div>
        );
    }

    return (
        <div className="custom-container mx-auto px-4 py-8">
            {/* Search Header */}
            <div className="mb-8">
                <Typography variant='body-m' className='!font-semibold text-[var(--color-violet-80)]'>
                    {loading ? 'Searching...' : `Results for "${query}" (${totalResults})`}
                </Typography>
                {!loading && !error && (
                    <Typography variant='body-s' className="text-grey-60 opacity-[0.5] w-[80%] mt-2">
                        {totalResults === 0
                            ? 'No products found'
                            : `Our online catalogue showcases the variety of products we carry. Please note availability and pricing vary by depot and change daily. For latest offers, visit your local Dhamecha depot.`}
                    </Typography>
                )}
            </div>

            {/* Loading State */}
            {loading && (
                <div className="flex justify-center items-center py-16">
                    <div className="text-center">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-violet-80"></div>
                        <p className="mt-4 text-grey-60">Loading search results...</p>
                    </div>
                </div>
            )}

            {/* Error State */}
            {!loading && error && (
                <div className="text-center py-16">
                    <svg
                        className="w-20 h-20 mx-auto text-red-500 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                    <h3 className="text-xl font-semibold text-grey-80 mb-2">Oops! Something went wrong</h3>
                    <p className="text-grey-60">{error}</p>
                    <button
                        onClick={() => fetchSearchResults(query, page)}
                        className="mt-4 px-6 py-2 bg-violet-80 text-white rounded-lg hover:bg-violet-90 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* No Results State */}
            {!loading && !error && products.length === 0 && (
                <div className="text-center py-16">
                    <svg
                        className="w-20 h-20 mx-auto text-grey-20 mb-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                    <h3 className="text-xl font-semibold text-grey-80 mb-2">No products found</h3>
                    <p className="text-grey-60 mb-4">
                        We couldn't find any products matching "{query}"
                    </p>
                    <p className="text-sm text-grey-50">
                        Try searching with different keywords or browse our categories
                    </p>
                </div>
            )}

            {/* Search Results Grid */}
            {!loading && !error && products.length > 0 && (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {products.map((product) => (
                            <ProductDetailCard
                                key={product.id}
                                productCode={product.productCode}
                                imageUrl={product.imageUrl || '/images/DefaultImage.png'}
                                description={product.description}
                                packageDescription={product.packageDescription || ''}
                                promotionName={product.promotionName ?? null}
                                unitOfSelling={product.unitOfSelling}
                            />
                        ))}
                    </div>

                    {/* Pagination */}
                    {renderPagination()}
                </>
            )}
        </div>
    );
};

export default SearchResults;