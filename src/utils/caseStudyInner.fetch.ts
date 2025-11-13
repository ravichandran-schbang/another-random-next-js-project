// import { notFound } from "next/navigation";

export const getCaseStudyInnerData = async (slug: string | null) => {
  try {
    if (!slug) throw new Error();

    const token = process.env.NEXT_PUBLIC_TOKEN;

    const response = await fetch(process.env.NEXT_PUBLIC_BASE_API_URL + slug, {
      next: { revalidate: 30 },
      // cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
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
