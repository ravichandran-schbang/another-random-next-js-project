import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const page = searchParams.get("page") || "1";
  const pageSize = searchParams.get("pageSize") || "5";

  const currentPage = parseInt(page);
  const limit = parseInt(pageSize);
  const apiUrl = `${process.env.NEXT_PUBLIC_BASE_API_URL}/case-studies?sort[0]=title:asc&populate[section_one][populate][section_media_desktop][fields][0]=url&populate[section_one][populate][section_media_desktop][fields][1]=alternativeText&populate[section_one][populate][section_media_desktop][fields][2]=mime&populate[section_one][populate][section_media_desktop][fields][3]=ext&populate[section_one][populate][section_media_mobile][fields][0]=url&populate[section_one][populate][section_media_mobile][fields][1]=alternativeText&populate[section_one][populate][section_media_mobile][fields][2]=mime&populate[section_one][populate][section_media_mobile][fields][3]=ext&fields[0]=title&fields[1]=slug&fields[2]=short_description&fields[3]=is_spot_light&pagination[pageSize]=${limit}&pagination[page]=${currentPage}&status=published&fields[4]=cta_title`;

  try {
    const token = process.env.NEXT_PUBLIC_TOKEN;
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`API responded with status: ${response.status}`);
    }

    const result = await response.json();
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("Error fetching case study products:", error);
    return NextResponse.json(
      { error: "Failed to fetch case study products" },
      { status: 500 }
    );
  }
}
