import { notFound } from "next/navigation";

export const getDataBySlug = async (slug: string | null) => {

    try {

        if (!slug) throw new Error()

        const response = await fetch(process.env.BASE_API_URL + slug, {
            cache: 'no-store',
            headers: {
                Authorization: `Bearer ${process.env.TOKEN}`
            }
        });
        const result = await response.json();


        if (response.statusText !== 'OK') {
            throw new Error()
        }
        else if (
            result?.data &&
            result?.data[0] &&
            result?.data[0]?.layouts &&
            result?.data[0]?.layouts
        ) {
            console.log(result.data[0].layouts[0]);

            return result.data[0].layouts[0];
        }
        else {
            throw new Error()
        }
    }
    catch (error) {
        return notFound()
    }
}