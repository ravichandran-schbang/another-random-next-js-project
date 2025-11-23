import React from 'react';
import SearchResults from '@/app/components/search/ShowSearchResult';

export default function SearchPage() {
    return (
        <div className="min-h-screen mt-[125px] lg:mt-[135px]">
            <div className=' !pb-[40px] lg:!pb-[60px]'>
                <SearchResults />
            </div>

        </div>
    );
}