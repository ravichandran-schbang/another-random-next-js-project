import { NextRequest, NextResponse } from 'next/server';

const BASE_API_URL = process.env.NEXT_PUBLIC_BASE_API_URL || 'https://dhamecha-api.letschbang.com';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const query = searchParams.get('query') || '';
        const page = searchParams.get('page') || '1';
        const pageSize = searchParams.get('pageSize') || '20';

        const startTime = Date.now();

        if (!query || query.trim().length === 0) {
            return NextResponse.json({
                data: [],
                meta: {
                    pagination: {
                        page: parseInt(page, 10),
                        pageSize: parseInt(pageSize, 10),
                        pageCount: 0,
                        total: 0
                    },
                    query,
                    processingTime: Date.now() - startTime
                }
            });
        }

        const apiUrl = new URL(`${BASE_API_URL}/products/search`);
        apiUrl.searchParams.append('query', query);
        apiUrl.searchParams.append('page', page);
        apiUrl.searchParams.append('pageSize', pageSize);

        // Fetch data from the backend API
        const response = await fetch(apiUrl.toString(), {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },

            signal: AbortSignal.timeout(10000),
        });

        if (!response.ok) {
            throw new Error(`Backend API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (data.meta) {
            data.meta.processingTime = Date.now() - startTime;
        }

        return NextResponse.json(data);

    } catch (error) {
        console.error('Search API Error:', error);

        if (error instanceof Error && error.name === 'AbortError') {
            return NextResponse.json(
                {
                    error: 'Request Timeout',
                    message: 'The search request took too long to complete. Please try again.'
                },
                { status: 408 }
            );
        }

        // Check if it's a fetch error (network issues)
        if (error instanceof TypeError && error.message.includes('fetch')) {
            return NextResponse.json(
                {
                    error: 'Network Error',
                    message: 'Unable to connect to the search service. Please check your connection and try again.'
                },
                { status: 503 }
            );
        }

        return NextResponse.json(
            {
                error: 'Internal Server Error',
                message: 'Failed to process search request. Please try again later.'
            },
            { status: 500 }
        );
    }
}