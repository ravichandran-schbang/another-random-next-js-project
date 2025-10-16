import { notFound } from "next/navigation";

export const getCaseStudyInnerData = async (slug: string | null) => {
  try {
    if (!slug) throw new Error();

    const response = await fetch(process.env.BASE_API_URL + slug, {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${process.env.TOKEN}`,
      },
    });
    const result = await response.json();

    if (result) {
      return result;
    } else {
      throw new Error();
    }
  } catch (error) {
    console.log("error :", error);
    return notFound();
  }
};
