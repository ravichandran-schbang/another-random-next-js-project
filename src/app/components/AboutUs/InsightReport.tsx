import React from "react";
import Typography from "../typography";
import Image from "next/image";

export default function InsightReport() {
  return (
    <div className="w-full">
      <div className="mb-[24px] lg:mb-[56px]">
        <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
          Reports
        </Typography>
        <Typography variant="h2-m">Insights and Resources</Typography>
      </div>
      <div className="grid grid-cols-1  lg:grid-cols-[70%_30%] gap-[24px] lg:gap-[30px]">
        <div className="p-[24px] rounded-2xl bg-[#F3EDF8] grid grid-cols-1 lg:grid-cols-2 gap-[32px] ">
          <Image
            src="/images/character1.png"
            alt="Insight Report 1"
            width={424}
            height={267}
            className="w-[424px] h-[267px] object-cover rounded-2xl"
          />
          <div className="flex flex-col justify-between">
            <Typography variant="body-xl">Risk Profile Reports</Typography>

            <div className="flex gap-2 items-center mt-2">
              <Typography variant="body-m" className="text-gray-600 ">
                Financial year ending 31st March 2025
              </Typography>
              <Image
                src={"/images/icons/ArrowUpRight.svg"}
                width={20}
                height={20}
                alt="svg"
                className="w-[20px] h-[20px]"
              />
            </div>
          </div>
        </div>
        <div className="p-[24px] rounded-2xl bg-[#F3EDF8] h-full ">
          <div className="flex flex-col justify-between h-full ">
            <Typography variant="body-xl">Risk Profile Reports</Typography>
            <div className="flex gap-2 items-center mt-2">
              <Typography variant="body-m" className="text-gray-600 ">
                Financial year ending 31st March 2025
              </Typography>
              <Image
                src={"/images/icons/ArrowUpRight.svg"}
                width={20}
                height={20}
                alt="svg"
                className="w-[20px] h-[20px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
