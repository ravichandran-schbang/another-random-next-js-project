import React from "react";
import Typography from "../typography";
import Image from "next/image";

interface PeopleCommunityProps {
  title: string;
  sub_title: string;
  description: string;
  section_media_desktop: {
    url: string;
    alternativeText: string | null;
    mime: string;
  };
  section_media_mobile: {
    url: string;
    alternativeText: string | null;
    mime: string;
  };
}

export default function PeopleCommunity({
  data,
}: {
  data: PeopleCommunityProps;
}) {
  const {
    title,
    sub_title,
    description,
    section_media_desktop,
    section_media_mobile,
  } = data;
  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-2 md:gap-10 items-center">
      <div>
        {title && (
          <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
            {title}
          </Typography>
        )}
        {sub_title && (
          <Typography variant="h2-m" className="mt-3 mb-[24px] lg:mb-[56px]">
            {sub_title}
          </Typography>
        )}
        <div>
          <Image
            src={section_media_desktop?.url || "images/DefaultImage.png"}
            alt={
              section_media_desktop?.alternativeText || "People Community Image"
            }
            width={608}
            height={408}
            className="w-full h-[237px] rounded-lg block md:hidden mb-6"
          />
        </div>
        {description && (
          <Typography
            variant="body-m"
            className="text-grey-60 mb-7"
            dangerouslySetInnerHTML={{ __html: description }}
          ></Typography>
        )}
      </div>
      <div>
        <Image
          src={section_media_mobile?.url || "/images/DefaultImage.png"}
          alt={
            section_media_mobile?.alternativeText || "People Community Image"
          }
          width={608}
          height={408}
          className="w-full h-[408px] mt-8 rounded-lg hidden md:block"
        />
      </div>
    </div>
  );
}
