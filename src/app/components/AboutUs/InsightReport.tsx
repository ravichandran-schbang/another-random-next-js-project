import React from "react";
import Typography from "../typography";
import Image from "next/image";

export default function InsightReport() {
  return (
    <div className="w-full">
      <div className="mb-[56px]">
        <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
          Reports
        </Typography>
        <Typography variant="h2-m">Insights and Resources</Typography>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[56px] mt-8"></div>
    </div>
  );
}
