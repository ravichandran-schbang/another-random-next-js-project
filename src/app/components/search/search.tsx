import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SearchSuggestions from '@/app/components/search/searchSuggestion';

interface SearchInputProps {
    placeholderTexts?: string[];
    className?: string;
    containerClassName?: string;
    animationDuration?: number;
    showSuggestions?: boolean;
    autoFocus?: boolean;
    dropdownZIndex?: number;
}

const SearchInput: React.FC<SearchInputProps> = ({
    placeholderTexts = ["'Beers'", "'Ice Cream'", "'Choclates'", "'Snacks'", "'Picles'", "'Soft Drinks'"],
    className = '',
    containerClassName = '',
    animationDuration = 15,
    showSuggestions = true,
    autoFocus = false,
    dropdownZIndex = 50
}) => {
    const [inputValue, setInputValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Auto focus input when prop changes
    useEffect(() => {
        if (autoFocus && inputRef.current) {
            inputRef.current.focus();
        }
    }, [autoFocus]);

    const totalItems = placeholderTexts.length + 1;
    const stepPercentage = 100 / totalItems;
    const holdPercentage = stepPercentage * 0.7;

    const generateKeyframes = () => {
        let keyframes = '@keyframes verticalScroll { ';

        for (let i = 0; i <= totalItems; i++) {
            const startPercent = i * stepPercentage;
            const holdPercent = Math.min(startPercent + holdPercentage, 100);
            const translateValue = i * -24;

            if (startPercent <= 100) {
                keyframes += `${startPercent}% { transform: translateY(${translateValue}px); } `;
            }
            if (holdPercent <= 100 && holdPercent !== startPercent) {
                keyframes += `${holdPercent}% { transform: translateY(${translateValue}px); } `;
            }
        }

        keyframes += '}';
        return keyframes;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setInputValue(value);

        // Show dropdown when user starts typing
        if (value.trim().length > 0 && showSuggestions) {
            setShowDropdown(true);
        } else {
            setShowDropdown(false);
        }
    };

    const handleInputFocus = () => {
        setIsFocused(true);
        // Show dropdown if there's already text
        if (inputValue.trim().length > 0 && showSuggestions) {
            setShowDropdown(true);
        }
    };

    const handleInputBlur = () => {
        setIsFocused(false);
        // Delay hiding dropdown to allow click on suggestions
        setTimeout(() => {
            if (!containerRef.current?.contains(document.activeElement)) {
                setShowDropdown(false);
            }
        }, 200);
    };

    const handleSearch = () => {
        if (inputValue.trim()) {
            router.push(`/search?q=${encodeURIComponent(inputValue.trim())}`);
            setShowDropdown(false);
            // Clear the input after search on mobile
            if (window.innerWidth < 768) {
                setInputValue('');
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
        if (e.key === 'Escape') {
            setShowDropdown(false);
            inputRef.current?.blur();
        }
    };

    const handleSearchButtonClick = (e: React.MouseEvent) => {
        e.preventDefault();
        handleSearch();
    };

    return (
        <>
            <style>
                {generateKeyframes()}
                {`
                    .animated-text-wrapper {
                        height: 24px;
                        overflow: hidden;
                        position: relative;
                        display: inline-block;
                        vertical-align: middle;
                    }
                    
                    .animated-text {
                        animation: verticalScroll ${animationDuration}s linear infinite;
                    }
                    
                    .animated-text span {
                        display: block;
                        height: 24px;
                        line-height: 24px;
                        white-space: nowrap;
                    }
                    
                    .placeholder-container {
                        transition: opacity 0.2s ease-in-out;
                    }
                    
                    .placeholder-hidden {
                        opacity: 0;
                    }
                `}
            </style>

            <div className={`relative ${containerClassName}`} ref={containerRef}>
                <button
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-grey-40 hover:text-violet-80 transition-colors z-10"
                    aria-label="Search"
                    type="button"
                    onClick={handleSearchButtonClick}
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </button>

                <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    onKeyDown={handleKeyDown}
                    placeholder=" "
                    className={`w-full px-4 py-2 pl-10 bg-grey-5 border border-grey-10 rounded-lg body-m focus:outline-none focus:ring-2 focus:ring-violet-40 focus:border-transparent ${className}`}
                />

                {/* Clear button */}
                {inputValue && (
                    <button
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-grey-40 hover:text-grey-60 transition-colors z-10"
                        aria-label="Clear search"
                        type="button"
                        onClick={() => {
                            setInputValue('');
                            setShowDropdown(false);
                            inputRef.current?.focus();
                        }}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}

                {/* Animated placeholder overlay */}
                <div
                    className={`placeholder-container flex gap-1 absolute left-10 top-1/2 -translate-y-1/2 pointer-events-none text-grey-40 body-m ${(inputValue || isFocused) ? 'placeholder-hidden' : ''
                        }`}
                >
                    <span className="inline-block">Search  </span>
                    <div className="pr-1 animated-text-wrapper inline-block">
                        <div className="animated-text">
                            {placeholderTexts.map((text, index) => (
                                <span key={index} className="">
                                    {text}
                                </span>
                            ))}
                            {/* Duplicate first item for seamless loop */}
                            <span className="">
                                {placeholderTexts[0]}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Search Suggestions Dropdown */}
                {showSuggestions && (
                    <SearchSuggestions
                        query={inputValue}
                        isOpen={showDropdown}
                        onClose={() => setShowDropdown(false)}
                        onSelectProduct={(product) => {
                            setInputValue(product.description);
                            setShowDropdown(false);
                        }}
                        zIndex={dropdownZIndex}
                    />
                )}
            </div>
        </>
    );
};

export default SearchInput;