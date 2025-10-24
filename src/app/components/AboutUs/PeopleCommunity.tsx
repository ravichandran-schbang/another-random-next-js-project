import React from "react";
import Typography from "../typography";
import Image from "next/image";

export default function PeopleCommunity() {
  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-2 md:gap-10 items-center">
      <div>
        <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
          CSR
        </Typography>
        <Typography variant="h2-m" className="mt-3 mb-[24px] lg:mb-[56px]">
          Giving Back to People and Communities
        </Typography>
        <div>
          <Image
            src="/images/ss2.png"
            alt="People Community Image"
            width={608}
            height={408}
            className="w-full h-[237px] rounded-lg block md:hidden mb-6"
          />
        </div>
        <Typography variant="body-m" className="text-grey-60 mb-7">
          At Dhamecha, we’ve always believed in looking after our people and the
          communities we serve. From creating safe workplaces with regular
          health and safety training to encouraging care for the environment, we
          put wellbeing first.
        </Typography>
        <Typography variant="body-m" className="text-grey-60">
          Our commitment to giving back began with the Laduma Dhamecha
          Charitable Trust, founded in honour of our late mother’s role in
          shaping our journey. Through this Trust, we’ve supported long-term
          causes locally, nationally, and globally, alongside donations to a
          wide range of charities.
        </Typography>
      </div>
      <div>
        <Image
          src="/images/ss2.png"
          alt="People Community Image"
          width={608}
          height={408}
          className="w-full h-[408px] mt-8 rounded-lg hidden md:block"
        />
      </div>
    </div>
  );
}
