import React, { Suspense } from 'react';
import SearchResults from '@/app/components/search/ShowSearchResult';

function SearchResultsLoader() {
    return (
        <div className="custom-container mx-auto px-4 py-8">
            <div className="flex justify-center items-center py-16">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-violet-80"></div>
                    <p className="mt-4 text-grey-60">Loading search results...</p>
                </div>
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <div className="min-h-screen mt-[125px] lg:mt-[135px]">
            <div className='!pb-[40px] lg:!pb-[60px]'>
                <Suspense fallback={<SearchResultsLoader />}>
                    <SearchResults />
                </Suspense>
            </div>
        </div>
    );
}