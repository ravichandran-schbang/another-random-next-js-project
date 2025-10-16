import { notFound } from "next/navigation";

export const getHeaderFooterData = async () => {

    try {
        const response = await fetch(process.env.BASE_API_URL + '/header-and-footer', {
            cache: 'no-store',
            headers: {
                Authorization: `Bearer ${process.env.TOKEN}`
            }
        });
        const result = await response.json();

        if (result?.data) {
            return result.data;
        }
        else {
            console.error('error in header-and-footer api');
            return null;
        }
    } catch (error) {
        console.log("error :", error);
        return notFound()
    }


}