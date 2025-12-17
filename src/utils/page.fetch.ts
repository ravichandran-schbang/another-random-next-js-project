// import { notFound } from "next/navigation";

export const getDataBySlug = async (slug: string | null, getMeta: boolean = false) => {

    try {

        if (!slug) throw new Error()
        const token = process.env.NEXT_PUBLIC_TOKEN;
        const response = await fetch(process.env.NEXT_PUBLIC_BASE_API_URL + slug, {
            next: { revalidate: 30 },
            // cache: 'no-store',
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        if (!response.ok) {
            console.error('Page API request failed with status:', response.status);
            return null;
        }
        const result = await response.json();

        if (getMeta && result?.data?.[0]?.seo) {
            return result?.data?.[0]?.seo;
        }
        else if (result?.data?.[0]?.layouts?.[0]) {
            return result.data[0].layouts[0];
        }
        else {
            throw new Error()
        }
    }
    catch (error) {
        console.log("error :", error);
        return null
    }
}