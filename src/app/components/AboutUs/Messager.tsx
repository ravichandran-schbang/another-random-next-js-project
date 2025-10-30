import React from "react";
import Typography from "../typography";
import Image from "next/image";

interface MessagerProps {
  title: string;
  sub_title: string;
  section_cards: {
    description: string;
    sub_title: string;
    tilte: string;
    media_desktop: {
      url: string;
      alternativeText: string | null;
      mime: string;
    };
    media_mobile: {
      url: string;
      alternativeText: string | null;
      mime: string;
    };
  }[];
}

export default function Messager({ data }: { data: MessagerProps }) {
  const { title, sub_title, section_cards } = data;
  return (
    <div className="w-full">
      {title && <Typography variant="h2-s">{title}</Typography>}
      {sub_title && <Typography variant="h2-m">{sub_title}</Typography>}

      {section_cards?.length > 0 && (
        <div className="w-full mt-6 md:mt-[56px] ">
          {section_cards?.map((item, index) => (
            <div className="w-full grid grid-cols-1 md:grid-cols-[25%_45%] gap-4 md:gap-10 justify-center items-center" key={index}>
              <Image
                src={item?.media_desktop?.url || "/images/DefaultImage.png"}
                width={343}
                height={395}
                className="w-full h-[395px] object-cover rounded-3xl hidden md:block"
                alt="messanger"
              />
              <Image
                src={item?.media_mobile?.url || "/images/DefaultImage.png"}
                width={343}
                height={395}
                className="w-full h-[237px] object-cover rounded-3xl block md:hidden"
                alt="messanger"
              />
              <div>
                {item?.description && (
                  <Typography
                    variant="body-xl"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                    className="messager-text mb-4"
                  ></Typography>
                )}
                {item?.tilte && (
                  <Typography variant="body-m">{item.tilte}</Typography>
                )}
                {item?.sub_title && (
                  <Typography variant="body-m">{item.sub_title}</Typography>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
