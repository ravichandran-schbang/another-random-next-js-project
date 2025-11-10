// import { notFound } from "next/navigation";

export const getCaseStudyInnerData = async (slug: string | null) => {
  try {
    if (!slug) throw new Error();

    const response = await fetch(process.env.NEXT_PUBLIC_BASE_API_URL + slug, {
      next: { revalidate: 30 },
      // cache: "no-store",
      headers: {
        Authorization: `Bearer ${process.env.TOKEN}`,
      },
    });
    if (!response.ok) {
      console.error('Case Study API request failed with status:', response.status);
      return null;
    }

    const result = await response.json();

    if (result) {
      return result;
    } else {
      throw new Error();
    }
  } catch (error) {
    console.log("error :", error);
    return null;
  }
};
