import React, { Suspense } from "react";
import { getDataBySlug } from "@/utils/page.fetch";
import DownloadAppImage from "@/app/components/downloadAppImage";
import StoreLocatorContent from "@/app/components/Store/StoreLocatorContent";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata() {
  const data = await getDataBySlug('/page/by-slug/store-locator', true);
  const siteURL = 'https://dhamecha-api.letschbang.com';
  const metaTitle = data?.metaTitle;
  const metaDescription = data?.metaDescription;

  const seoStructuredObject = {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: data?.canonicalURL || `${siteURL}/store-locator`
    },
    keywords: data?.keywords ? [data.keywords] : '',
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${siteURL}/store-locator`,
      siteName: 'Dhamecha',
      images: [
        {
          url: data?.metaImage?.data?.attributes?.url || `${siteURL}/Dhamechalogo.png`,
          width: 500,
          height: 300
        }
      ],
      locale: 'en_US',
      type: 'website'
    }
  }
  return seoStructuredObject;

}

export default async function StoreLocatorPage({ searchParams }: PageProps) {
  const pageData = await getDataBySlug("/page/by-slug/store-locator");
  const params = await searchParams;

  const { section_one, section_two } = pageData;

  // Get search param from URL
  const initialSearch = typeof params.search === 'string' ? params.search : undefined;

  return (
    <>
      <div className="min-h-screen mt-[105px] lg:mt-[120px]">
        {section_one ? (
          <Suspense fallback={<div className="flex items-center justify-center h-96">Loading...</div>}>
            <StoreLocatorContent
              data={section_one}
              initialSearch={initialSearch}
            />
          </Suspense>
        ) : null}

        {section_two ? (
          <div className="!pt-[40px] lg:!pt-[60px]">
            <DownloadAppImage data={section_two} />
          </div>
        ) : null}
      </div>
    </>
  );
}