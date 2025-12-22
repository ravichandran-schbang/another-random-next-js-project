import React, { Suspense } from "react";
import { getDataBySlug } from "@/utils/page.fetch";
import DownloadAppImage from "@/app/components/downloadAppImage";
import StoreLocatorContent from "@/app/components/Store/StoreLocatorContent";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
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