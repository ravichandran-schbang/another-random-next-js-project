import React from "react";
import Typography from "../typography";
import Image from "next/image";

interface OurLeadershipProps {
  id: number;
  title: string;
  sub_title: string;
  section_texts: {
    text: string;
  }[];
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

export default function OurLeadership({ data }: { data: OurLeadershipProps }) {
  const {
    title,
    sub_title,
    section_media_desktop,
    section_media_mobile,
    section_texts,
  } = data;
  return (
    <div className="w-full">
      <div className="mb-[24px] md:mb-[56px]">
        {title && (
          <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
            {title}
          </Typography>
        )}
        {sub_title && <Typography variant="h2-m">{sub_title}</Typography>}
      </div>

      <div className="bg-violet-5 rounded-3xl">
        <Image
          src={section_media_desktop?.url || "/images/DefaultImage.png"}
          alt={section_media_desktop?.alternativeText || "Our Leadership Team"}
          width={1200}
          height={554}
          className="w-full h-[554px] rounded-tl-3xl rounded-tr-3xl md:rounded-lg object-top object-cover hidden md:block"
        />

        <Image
          src={section_media_mobile?.url || "/images/DefaultImage.png"}
          alt={section_media_mobile?.alternativeText || "Our Leadership Team"}
          width={1200}
          height={554}
          className="w-full h-[183px] rounded-tl-3xl rounded-tr-3xl md:rounded-lg object-cover block md:hidden"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[30%_60%] gap-6 md:mt-8">
        {section_texts[0]?.text && (
          <div className="p-[16px] bg-violet-5 rounded-bl-3xl rounded-br-3xl  md:rounded-lg">
            <Typography variant="body-l" className="text-grey-60 ">
              {section_texts[0]?.text}
            </Typography>
          </div>
        )}

        {section_texts[1]?.text && (
          <div>
            <Typography variant="body-l" className="text-grey-60 ">
              {section_texts[1]?.text}
            </Typography>
          </div>
        )}
      </div>
    </div>
  );
}
