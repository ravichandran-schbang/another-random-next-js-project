'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import type { Depot, LatLng } from '../../types/storeLocator.type';
import Typography from '../components/typography';
import StoreAccordion from '@/app/components/Store/StoreAccordion';

// Constants
const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY || 'AIzaSyAhfrpm1z0LCo5XttUQ0bYXW8DCm64Z0k8';
const API_ENDPOINT = 'https://adminportal.dhamecha.cloud/api/Dhamecha/depots-with-timing';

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

// Custom hooks
const useDepotsFetch = () => {
  const [depots, setDepots] = useState<Depot[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDepots = async (): Promise<void> => {
      try {
        const response = await fetch(API_ENDPOINT, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.XYdjslO9kQ5p3n8gQf2zZL5cV7mT2rD9aK4bL8nM6qP9uT1wR2xYvZ6cX9jB3hK7pM1vL4nQ6eU5cW8sD3rA9mK5tB2oN7fP1uJ6cH2qL8eW9yR4mV7dT3pF8nQ6rA9xK5mC2oL7gT1uJ9fD4zM8qP6wR3vN2xH7kT1bJ5mQ9zY4cX8fD2nG6uR1wT9sK3pM7jQ5cV8nZ2rD6`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch depots: ${response.status}`);
        }
        const data: Depot[] = await response.json();
        setDepots(data);
        setError(null);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
        console.error('Error fetching depots:', errorMessage);
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    void fetchDepots();
  }, []);

  return { depots, loading, error };
};

// Main component
const StoreLocator: React.FC = () => {
  const { depots, loading, error } = useDepotsFetch();
  const [filteredDepots, setFilteredDepots] = useState<Depot[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDepot, setSelectedDepot] = useState<Depot | null>(null);
  const [mapCenter, setMapCenter] = useState<LatLng>(defaultCenter);
  const [mapZoom, setMapZoom] = useState<number>(DEFAULT_ZOOM);

  useEffect(() => {
    setFilteredDepots(depots);
  }, [depots]);

  // Parse coordinates helper function
  const parseCoordinates = useCallback((depot: Depot): LatLng => ({
    lat: parseFloat(depot.latitude),
    lng: parseFloat(depot.longitude),
  }), []);

  // Handle search - simplified to just filter the accordion
  const handleSearch = useCallback((value: string): void => {
    setSearchQuery(value);

    if (value.trim() === '') {
      // Reset to show all depots
      setFilteredDepots(depots);
      setSelectedDepot(null);
      setMapCenter(defaultCenter);
      setMapZoom(DEFAULT_ZOOM);
      return;
    }

    // Filter depots based on search query
    const searchTerm = value.toLowerCase();
    const filtered = depots.filter((depot: Depot): boolean => {
      const searchableFields = [
        depot.name,
        depot.postCode,
        depot.address1,
        depot.address2,
        depot.address3,
      ];

      return searchableFields.some(field =>
        field?.toLowerCase().includes(searchTerm)
      );
    });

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
  }, [depots, parseCoordinates]);

  // Handle clear search
  const handleClearSearch = useCallback((): void => {
    setSearchQuery('');
    setFilteredDepots(depots);
    setSelectedDepot(null);
    setMapCenter(defaultCenter);
    setMapZoom(DEFAULT_ZOOM);
  }, [depots]);

  // Handle marker click
  const handleMarkerClick = useCallback((depot: Depot): void => {
    setSelectedDepot(depot);
    setMapCenter(parseCoordinates(depot));
    setMapZoom(DETAIL_ZOOM);
  }, [parseCoordinates]);

  // Handle depot click from accordion
  const handleDepotClick = useCallback((depot: Depot | null): void => {
    if (depot) {
      setSelectedDepot(depot);
      setMapCenter(parseCoordinates(depot));
      setMapZoom(DETAIL_ZOOM);
    } else {
      setSelectedDepot(null);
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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-600">Error loading depots: {error}</div>
      </div>
    );
  }

  return (
    <div className="custom-container mx-auto mt-[100px] !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
      {/* Header */}
      <div className="mb-[60px]">
        <Typography variant='h2-s' className='uppercase'>store locator</Typography>
        <Typography variant='h2-m' className=''>Find Your Nearest Depot</Typography>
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

          <StoreAccordion
            depots={filteredDepots}
            activeDepotId={selectedDepot?.id || null}
            onDepotClick={handleDepotClick}
            loading={loading}
          />

          {/* Show message when no results found */}
          {!loading && searchQuery && filteredDepots.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No depots found matching &quot;{searchQuery}&quot;
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default StoreLocator;