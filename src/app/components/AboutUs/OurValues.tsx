import React from "react";
import Typography from "../typography";
import Image from "next/image";

export default function OurValues() {
  return (
    <div className="w-full">
      <div className="mb-[56px]">
        <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]"> Our Values</Typography>
        <Typography variant="h2-m">what we stand for</Typography>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[56px] mt-8">
        {[
          "/images/icons/moon.svg",
          "/images/icons/misc.svg",
          "/images/icons/flower.svg",
        ].map((item, index) => (
          <div>
            <Image
              src={item}
              width={64}
              height={64}
              alt=""
              className="w-[64px] h-[64px]"
            />
            <Typography variant="body-xl" className="my-2 !font-medium">We Act</Typography>
            <Typography variant="body-l">
              We’ve built our business the way family businesses do, by stepping
              in, showing up, and doing what needs to be done. Our customers
              rely on us because we treat their challenges like our own.
            </Typography>
          </div>
        ))}
      </div>
    </div>
  );
}
