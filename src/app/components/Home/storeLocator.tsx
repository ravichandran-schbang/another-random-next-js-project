'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Typography from '../typography';
import { WordReveal, SplitTextReveal } from '../ScrollReveal';

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

interface Depot {
    id: string;
    name: string;
    postCode: string;
    address1: string;
    address2?: string;
    address3?: string;
}

interface storeLocator {
    title: string;
    sub_title_one: string;
    description: string;
}

interface storeProps {
    data: storeLocator;
}

const StoreLocator: React.FC<storeProps> = ({ data }) => {
    const [searchValue, setSearchValue] = useState('');
    const [suggestions, setSuggestions] = useState<Depot[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const debounceRef = useRef<NodeJS.Timeout | null>(null);
    const mapWrapperRef = useRef<HTMLDivElement>(null);
    const hasAnimatedRef = useRef(false);

    // Custom GSAP fade-in animation on viewport entry (runs only once)
    useEffect(() => {
        if (!mapWrapperRef.current || hasAnimatedRef.current) return;

        // Set initial state
        gsap.set(mapWrapperRef.current, {
            opacity: 0,
            y: 50,
        });

        // Create scroll trigger animation
        const scrollTrigger = ScrollTrigger.create({
            trigger: mapWrapperRef.current,
            start: 'top 85%',
            onEnter: () => {
                if (hasAnimatedRef.current) return;

                gsap.to(mapWrapperRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power2.out',
                    onComplete: () => {
                        hasAnimatedRef.current = true;
                    },
                });
            },
        });

        return () => {
            scrollTrigger.kill();
        };
    }, []);

    // Fetch suggestions from API route
    const fetchSuggestions = useCallback(async (query: string) => {
        if (query.trim().length < 2) {
            setSuggestions([]);
            setShowDropdown(false);
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch(`/api/StoreLocator?q=${encodeURIComponent(query)}`);

            if (!response.ok) {
                throw new Error('Failed to fetch suggestions');
            }

            const result = await response.json();

            // Adjust based on your API response structure
            const depots = result.data || result.depot_locations || result || [];
            setSuggestions(depots);
            setShowDropdown(depots.length > 0);
            setHighlightedIndex(-1);
        } catch (err) {
            console.error('Error fetching suggestions:', err);
            setError('Failed to load suggestions');
            setSuggestions([]);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Debounced search
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);

        // Clear previous timeout
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        // Set new debounced search
        debounceRef.current = setTimeout(() => {
            fetchSuggestions(value);
        }, 300);
    };

    // Handle suggestion click - open store locator page in new tab with search query only
    const handleSuggestionClick = (depot: Depot) => {
        setShowDropdown(false);
        setSearchValue(depot.name);

        // Open store locator page in new tab with depot name as search query
        const url = `/store-locator?search=${encodeURIComponent(depot.name)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    // Handle form submit (search button click or enter)
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();

        // If an item is highlighted, select it
        if (highlightedIndex >= 0 && suggestions[highlightedIndex]) {
            handleSuggestionClick(suggestions[highlightedIndex]);
            return;
        }

        if (suggestions.length === 1) {
            // If only one suggestion, select it
            handleSuggestionClick(suggestions[0]);
        } else if (searchValue.trim()) {
            // Open store locator page in new tab with search query
            const url = `/store-locator?search=${encodeURIComponent(searchValue)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    // Keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!showDropdown || suggestions.length === 0) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex(prev =>
                    prev < suggestions.length - 1 ? prev + 1 : 0
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex(prev =>
                    prev > 0 ? prev - 1 : suggestions.length - 1
                );
                break;
            case 'Enter':
                if (highlightedIndex >= 0) {
                    e.preventDefault();
                    handleSuggestionClick(suggestions[highlightedIndex]);
                }
                break;
            case 'Escape':
                setShowDropdown(false);
                setHighlightedIndex(-1);
                break;
        }
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node) &&
                inputRef.current &&
                !inputRef.current.contains(event.target as Node)
            ) {
                setShowDropdown(false);
                setHighlightedIndex(-1);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);

    return (
        <div className="w-full">
            <div className="flex flex-col md:flex-row items-center gap-5 justify-between">
                <div className="content-wrapper md:w-[40%]">
                    <SplitTextReveal splitType="words" stagger={0.05}>
                        <Typography variant='h2-s' className='mb-[10px] text-[var(--color-grey-60)]'>
                            {data.title}
                        </Typography>
                    </SplitTextReveal>
                    <WordReveal stagger={0.1} duration={0.6}>
                        <Typography variant='h2-m' className='mb-[20px]'>
                            {data.sub_title_one}
                        </Typography>
                    </WordReveal>
                    <WordReveal stagger={0.02} duration={0.9} delay={0.2}>
                        <Typography variant='body-m' className='mb-[20px]'>
                            {data.description}
                        </Typography>
                    </WordReveal>

                    {/* Search input */}
                    <div className='w-full relative'>
                        <form onSubmit={handleSearch}>
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Search by postcode or area"
                                value={searchValue}
                                onChange={handleSearchChange}
                                onKeyDown={handleKeyDown}
                                onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
                                className="w-full px-4 md:px-5 py-3 md:py-3.5 pr-12 bg-[var(--color-grey-5)] border border-[var(--color-grey-10)] rounded-lg text-body-m text-gray-700 placeholder-[var(--color-grey-20)] focus:outline-none focus:border-gray-400 transition-colors"
                                autoComplete="off"
                                role="combobox"
                                aria-expanded={showDropdown}
                                aria-haspopup="listbox"
                                aria-autocomplete="list"
                            />
                            <button
                                type="submit"
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                                aria-label="Search"
                            >
                                {isLoading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Search className="w-5 h-5" />
                                )}
                            </button>
                        </form>

                        {/* Suggestions Dropdown */}
                        {showDropdown && suggestions.length > 0 && (
                            <div
                                ref={dropdownRef}
                                className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-[300px] overflow-y-auto"
                                role="listbox"
                            >
                                {suggestions.map((depot, index) => (
                                    <div
                                        key={depot.id}
                                        onClick={() => handleSuggestionClick(depot)}
                                        onMouseEnter={() => setHighlightedIndex(index)}
                                        className={`px-4 py-3 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors ${index === highlightedIndex
                                            ? 'bg-[#F3EDF8]'
                                            : 'hover:bg-gray-50'
                                            }`}
                                        role="option"
                                        aria-selected={index === highlightedIndex}
                                    >
                                        <div className="flex items-start gap-3">
                                            <MapPin className={`w-5 h-5 mt-0.5 flex-shrink-0 ${index === highlightedIndex
                                                ? 'text-[#501573]'
                                                : 'text-gray-400'
                                                }`} />
                                            <div>
                                                <p className={`font-medium ${index === highlightedIndex
                                                    ? 'text-[#501573]'
                                                    : 'text-gray-900'
                                                    }`}>
                                                    {depot.name}
                                                </p>
                                                <p className="text-sm text-gray-500">
                                                    {depot.address1}
                                                    {depot.postCode && `, ${depot.postCode}`}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* No results message */}
                        {showDropdown && suggestions.length === 0 && !isLoading && searchValue.length >= 2 && (
                            <div
                                ref={dropdownRef}
                                className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg"
                            >
                                <div className="px-4 py-3 text-gray-500 text-center">
                                    No stores found for &quot;{searchValue}&quot;
                                </div>
                            </div>
                        )}

                        {/* Error message */}
                        {error && (
                            <div className="absolute z-50 w-full mt-1 bg-white border border-red-200 rounded-lg shadow-lg">
                                <div className="px-4 py-3 text-red-500 text-center text-sm">
                                    {error}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Map with custom GSAP animation */}
                <div ref={mapWrapperRef} className='map-wrapper'>
                    <Image
                        src="/map.svg"
                        alt="UK Map with Dhamecha Depot Locations"
                        width={500}
                        height={500}
                        className="object-contain"
                        priority
                    />
                </div>
            </div>
        </div>
    );
};

export default StoreLocator;