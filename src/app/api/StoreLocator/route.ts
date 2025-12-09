import { NextRequest, NextResponse } from 'next/server';

const BaseUrl = process.env.NEXT_PUBLIC_BASE_API_URL || '';
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN || '';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');

    if (!query || query.trim().length < 2) {
        return NextResponse.json({ data: [] });
    }

    try {
        const response = await fetch(
            `${BaseUrl}/depot-location?q=${encodeURIComponent(query)}`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${AUTH_TOKEN}`,
                },
                // Cache for 5 minutes
                next: { revalidate: 300 },
            }
        );

        if (!response.ok) {
            throw new Error(`API responded with status: ${response.status}`);
        }

        const data = await response.json();

        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching depot locations:', error);
        return NextResponse.json(
            { error: 'Failed to fetch depot locations' },
            { status: 500 }
        );
    }
}