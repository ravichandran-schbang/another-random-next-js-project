'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Depot, LatLng } from '@/types/storeLocator.type';
import Typography from '../typography';
import StoreAccordion from '@/app/components/Store/StoreAccordion';

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

const containerStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
} as const;

const defaultCenter: LatLng = {
    lat: 51.5074,
    lng: -0.1278,
} as const;

const DEFAULT_ZOOM = 7;
const DETAIL_ZOOM = 14;

interface StoreLocatorContentProps {
    data: {
        id: number;
        title: string;
        sub_title: string;
        depot_locations: Depot[];
    };
    initialSearch?: string;
}

const StoreLocatorContent: React.FC<StoreLocatorContentProps> = ({
    data,
    initialSearch
}) => {
    const depots = data.depot_locations;
    const router = useRouter();
    const searchParams = useSearchParams();

    const [filteredDepots, setFilteredDepots] = useState<Depot[]>([]);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [selectedDepot, setSelectedDepot] = useState<Depot | null>(null);
    const [mapCenter, setMapCenter] = useState<LatLng>(defaultCenter);
    const [mapZoom, setMapZoom] = useState<number>(DEFAULT_ZOOM);
    const [isInitialized, setIsInitialized] = useState(false);

    // Parse coordinates helper function
    const parseCoordinates = useCallback((depot: Depot): LatLng => ({
        lat: parseFloat(depot.latitude),
        lng: parseFloat(depot.longitude),
    }), []);

    // Filter depots based on search term
    const filterDepots = useCallback((searchTerm: string): Depot[] => {
        if (!searchTerm.trim()) return depots;

        const term = searchTerm.toLowerCase();
        return depots.filter((depot: Depot): boolean => {
            const searchableFields = [
                depot.name,
                depot.postCode,
                depot.address1,
                depot.address2,
                depot.address3,
            ];

            return searchableFields.some(field =>
                field?.toLowerCase().includes(term)
            );
        });
    }, [depots]);

    // Initialize with URL params
    useEffect(() => {
        if (isInitialized || depots.length === 0) return;

        const searchFromUrl = initialSearch || searchParams.get('search');

        if (searchFromUrl) {
            const filtered = filterDepots(searchFromUrl);
            setFilteredDepots(filtered);
            setSearchQuery(searchFromUrl);

            // If only one result, auto-select it
            if (filtered.length === 1) {
                const singleDepot = filtered[0];
                setSelectedDepot(singleDepot);
                setMapCenter(parseCoordinates(singleDepot));
                setMapZoom(DETAIL_ZOOM);
            }

            setIsInitialized(true);
            return;
        }

        // Default: show all depots
        setFilteredDepots(depots);
        setIsInitialized(true);
    }, [depots, initialSearch, searchParams, parseCoordinates, filterDepots, isInitialized]);

    // Update filtered depots when depots change (and not on initial load)
    useEffect(() => {
        if (isInitialized && !initialSearch && !searchParams.get('search')) {
            setFilteredDepots(depots);
        }
    }, [depots, isInitialized, initialSearch, searchParams]);

    // Handle search
    const handleSearch = useCallback((value: string): void => {
        setSearchQuery(value);

        // Update URL without navigation (for shareable links)
        const params = new URLSearchParams(searchParams.toString());
        if (value.trim()) {
            params.set('search', value);
        } else {
            params.delete('search');
        }
        router.replace(`/store-locator?${params.toString()}`, { scroll: false });

        if (value.trim() === '') {
            // Reset to show all depots
            setFilteredDepots(depots);
            setSelectedDepot(null);
            setMapCenter(defaultCenter);
            setMapZoom(DEFAULT_ZOOM);
            return;
        }

        // Filter depots based on search query
        const filtered = filterDepots(value);
        setFilteredDepots(filtered);

        // If only one result, auto-select it
        if (filtered.length === 1) {
            const singleDepot = filtered[0];
            setSelectedDepot(singleDepot);
            setMapCenter(parseCoordinates(singleDepot));
            setMapZoom(DETAIL_ZOOM);
        } else {
            // Reset map to default view when multiple results
            setSelectedDepot(null);
            setMapCenter(defaultCenter);
            setMapZoom(DEFAULT_ZOOM);
        }
    }, [depots, filterDepots, parseCoordinates, router, searchParams]);

    // Handle clear search
    const handleClearSearch = useCallback((): void => {
        setSearchQuery('');
        setFilteredDepots(depots);
        setSelectedDepot(null);
        setMapCenter(defaultCenter);
        setMapZoom(DEFAULT_ZOOM);

        // Clear URL params
        router.replace('/store-locator', { scroll: false });
    }, [depots, router]);

    // Handle marker click
    const handleMarkerClick = useCallback((depot: Depot): void => {
        setSelectedDepot(depot);
        setMapCenter(parseCoordinates(depot));
        setMapZoom(DETAIL_ZOOM);
    }, [parseCoordinates]);

    // Handle depot click from accordion
    const handleDepotClick = useCallback((depot: Depot | null): void => {
        setSelectedDepot(depot);
        if (depot) {
            setMapCenter(parseCoordinates(depot));
            setMapZoom(DETAIL_ZOOM);
        } else {
            setMapCenter(defaultCenter);
            setMapZoom(DEFAULT_ZOOM);
        }
    }, [parseCoordinates]);

    // Memoized marker positions
    const markerPositions = useMemo(() =>
        filteredDepots.map(depot => ({
            depot,
            position: parseCoordinates(depot)
        })),
        [filteredDepots, parseCoordinates]
    );

    return (
        <div className="custom-container mx-auto mt-[100px] !pt-[20px] lg:!pt-[35px] !pb-[40px] lg:!pb-[60px]">
            {/* Header */}
            <div className="mb-[30px] lg:mb-[60px]">
                <Typography variant='h2-s' className='uppercase'>{data.title}</Typography>
                <Typography variant='h2-m' className=''>{data.sub_title}</Typography>
            </div>

            <div className=''>
                {/* Search Bar - Mobile */}
                <div className="relative mb-8 lg:hidden">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleSearch(e.target.value)}
                        placeholder="Enter your postcode or area name"
                        className="bg-[#F8F8F8] w-full py-[11px] pl-[16px] pr-[50px] rounded-[8px] border-[1px] border-[#EEEEEE]"
                    />
                    {searchQuery && (
                        <button
                            onClick={handleClearSearch}
                            className="absolute right-12 top-3.5 text-gray-400 hover:text-gray-600"
                            type="button"
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}
                    <svg
                        className="absolute right-4 top-3.5 w-5 h-5 text-gray-400 pointer-events-none"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </div>
            </div>

            {/* Main Content */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Map Section */}
                <div className="rounded-lg overflow-hidden h-[600px]" aria-label="Map">
                    <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY}>
                        <GoogleMap
                            mapContainerStyle={containerStyle}
                            center={mapCenter}
                            zoom={mapZoom}
                        >
                            {markerPositions.map(({ depot, position }) => (
                                <Marker
                                    key={depot.id}
                                    position={position}
                                    onClick={() => handleMarkerClick(depot)}
                                    title={depot.name}
                                />
                            ))}

                            {selectedDepot && (
                                <InfoWindow
                                    position={parseCoordinates(selectedDepot)}
                                    onCloseClick={() => setSelectedDepot(null)}
                                >
                                    <div className="p-2">
                                        <h3 className="font-bold text-lg">{selectedDepot.name}</h3>
                                        <p className="text-sm text-gray-600 mt-1">
                                            {selectedDepot.address1}, {selectedDepot.address2}
                                        </p>
                                        <p className="text-sm text-gray-600">{selectedDepot.postCode}</p>
                                        <p className="text-sm text-gray-800 mt-2">
                                            <strong>Phone:</strong> {selectedDepot.mobile}
                                        </p>
                                    </div>
                                </InfoWindow>
                            )}
                        </GoogleMap>
                    </LoadScript>
                </div>

                {/* Depot List Section */}
                <div className="" aria-label="Depot list">
                    {/* Search Bar - Desktop */}
                    <div className="relative mb-8 hidden lg:block">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleSearch(e.target.value)}
                            placeholder="Enter your postcode or area name"
                            className="bg-[#F8F8F8] w-full py-[11px] pl-[16px] pr-[50px] rounded-[8px] border-[1px] border-[#EEEEEE]"
                        />
                        {searchQuery && (
                            <button
                                onClick={handleClearSearch}
                                className="absolute right-12 top-3.5 text-gray-400 hover:text-gray-600"
                                type="button"
                                aria-label="Clear search"
                            >
                                ×
                            </button>
                        )}
                        <svg
                            className="absolute right-4 top-3.5 w-5 h-5  pointer-events-none"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>

                    </div>

                    <StoreAccordion
                        depots={filteredDepots}
                        activeDepotId={selectedDepot?.id || null}
                        onDepotClick={handleDepotClick}
                        loading={false}
                    />

                    {/* Show message when no results found */}
                    {searchQuery && filteredDepots.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                            No depots found matching &quot;{searchQuery}&quot;
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default StoreLocatorContent;