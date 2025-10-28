import React from "react";
import Typography from "../typography";
import Image from "next/image";
import Link from "next/link";

interface InsightReportProps {
  id: number;
  title: string;
  sub_title: string;
  gender_pay_gap_reports: {
    media_desktop: {
      alternativeText: string;
      url: string;
      mime: string;
    };
    media_mobile: {
      alternativeText: string;
      url: string;
      mime: string;
    };
    reports: {
      title: string;
      file: {
        alternativeText: string;
        url: string;
      };
    }[];
    title: string;
  };
  risk_profile_reports: {
    media_desktop: {
      alternativeText: string;
      url: string;
      mime: string;
    };
    media_mobile: {
      alternativeText: string;
      url: string;
      mime: string;
    };
    reports: {
      title: string;
      file: {
        alternativeText: string;
        url: string;
      };
    }[];
    title: string;
  };
}

export default function InsightReport({ data }: { data: InsightReportProps }) {
  const { title, sub_title, gender_pay_gap_reports, risk_profile_reports } =
    data;
  return (
    <div className="w-full">
      <div className="mb-[24px] lg:mb-[56px]">
        {title && (
          <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
            {title}
          </Typography>
        )}
        {sub_title && <Typography variant="h2-m">{sub_title}</Typography>}
      </div>

      <div className="grid grid-cols-1  lg:grid-cols-[70%_30%] gap-[24px] lg:gap-[30px]">
        <div className="p-[24px] rounded-2xl bg-[#F3EDF8] grid grid-cols-1 lg:grid-cols-2 gap-[32px] ">
          <Image
            src={
              risk_profile_reports?.media_desktop?.url ||
              "/images/DefaultImage.png"
            }
            alt="Insight Report 1"
            width={424}
            height={267}
            className="w-full h-[267px] object-cover rounded-2xl"
          />

          <div className="flex flex-col justify-between">
            {risk_profile_reports?.title && (
              <Typography variant="body-xl">
                {risk_profile_reports.title}
              </Typography>
            )}
            {risk_profile_reports?.reports?.length > 0 && (
              <div className=" mt-2">
                {risk_profile_reports?.reports?.map((item, index) => (
                  <Link
                    key={"rofile_reportsreports" + index}
                    href={item?.file?.url}
                    download
                    target="_blank"
                    className="flex gap-2 items-center mt-2"
                  >
                    {item?.title && (
                      <Typography variant="body-m" className="text-gray-600 ">
                        {item.title}
                      </Typography>
                    )}
                    <Image
                      src={"/images/icons/ArrowUpRight.svg"}
                      width={20}
                      height={20}
                      alt="svg"
                      className="w-[20px] h-[20px]"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="p-[24px] rounded-2xl bg-[#F3EDF8] h-full ">
          <div className="flex flex-col justify-between h-full ">
            {gender_pay_gap_reports?.title && (
              <Typography variant="body-xl">
                {gender_pay_gap_reports.title}
              </Typography>
            )}
            {gender_pay_gap_reports?.reports?.length > 0 && (
              <div>
                {gender_pay_gap_reports?.reports?.map((item, index) => (
                  <Link
                    key={"gender_gap_reports" + index}
                    href={item?.file?.url}
                    download
                    target="_blank"
                    className="flex gap-2 items-center mt-2"
                  >
                    {item?.title && (
                      <Typography variant="body-m" className="text-gray-600 ">
                        {item.title}
                      </Typography>
                    )}
                    <Image
                      src={"/images/icons/ArrowUpRight.svg"}
                      width={20}
                      height={20}
                      alt="svg"
                      className="w-[20px] h-[20px]"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
