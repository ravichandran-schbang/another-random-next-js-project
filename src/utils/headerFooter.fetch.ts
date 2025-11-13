// import { notFound } from "next/navigation";

export const getHeaderFooterData = async () => {

    try {
        const token = process.env.NEXT_PUBLIC_TOKEN;
        const response = await fetch(process.env.NEXT_PUBLIC_BASE_API_URL + '/header-and-footer', {
            next: { revalidate: 30 },
            // cache: 'no-store',
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        if (!response.ok) {
            console.error('Header-footer API request failed with status:', response.status);
            return null;
        }
        const result = await response.json();

        if (result?.data) {
            return result.data;
        }
        else {
            console.error('error in header-and-footer api');
            return null;
        }
    } catch (error) {
        console.error("Error fetching header-footer data:", error);
        return null;
    }


}