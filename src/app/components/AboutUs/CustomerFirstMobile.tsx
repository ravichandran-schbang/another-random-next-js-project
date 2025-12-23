"use client";
import Typography from "../typography";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CustomerFirstProps {
  section_cards: { title?: string; description?: string }[];
  section_media_mobile: {
    url?: string;
    alternativeText?: string | null;
    mime?: string;
  };
}

export default function CustomerFirstMobile({
  data,
}: {
  data: CustomerFirstProps;
}) {
  return (
    <div className="w-full">
      <Image
        src={data?.section_media_mobile?.url || "/images/customer.png"}
        alt=""
        width={344}
        height={344}
        className="w-full h-[344px]"
      />

      {data?.section_cards?.length > 0 && (
        <div className="block md:hidden relative -mt-[60px]">
          {data.section_cards?.map((item, index) => (
            <div
              key={index}
              className="bg-violet-5 rounded-3xl py-4 px-6 transition-all mb-4"
            >
              {item?.title && (
                <Typography variant="body-xl" className="text-center font-bold">
                  {item.title}
                </Typography>
              )}
              {item?.description && (
                <Typography
                  variant="body-m"
                  className="pt-2 text-center text-gray-600"
                >
                  {item.description}
                </Typography>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
