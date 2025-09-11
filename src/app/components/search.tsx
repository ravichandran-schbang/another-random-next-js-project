// components/SearchInput.tsx
import React from 'react';

interface SearchInputProps {
    placeholder?: string;
    className?: string;
    containerClassName?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
    placeholder = "Search 'rice'",
    className = '',
    containerClassName = ''
}) => {
    return (
        <div className={`relative ${containerClassName}`}>
            <button
                className="absolute left-3 top-1/2 -translate-y-1/2 text-grey-40 hover:text-violet-80 transition-colors"
                aria-label="Search"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </button>
            <input
                type="text"
                placeholder={placeholder}
                className={`w-full px-4 py-2 pl-10 bg-grey-5 border border-grey-10 rounded-lg body-m focus:outline-none focus:ring-2 focus:ring-violet-40 focus:border-transparent ${className}`}
            />

        </div>
    );
};

export default SearchInput;