import React from "react";
import Typography from "../typography";
import Image from "next/image";

export default function OurLeadership() {
  return (
    <div className="w-full">
      <div className="mb-[24px] md:mb-[56px]">
        <Typography variant="h2-s" className="text-grey-60 tracking-[1.96px]">
          
          Our Leadership
        </Typography>
        <Typography variant="h2-m">At the Helm of Dhamecha</Typography>
      </div>

      <div className="bg-violet-5">
        <Image
          src="/images/ss2.png"
          alt="Our Leadership Team"
          width={1200}
          height={554}
          className="w-full h-[183px] md:h-[554px] rounded-tl-3xl rounded-tr-3xl md:rounded-lg"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[30%_60%] gap-6 md:mt-8">
        <div className="p-[16px] bg-violet-5 rounded-bl-3xl rounded-br-3xl  md:rounded-lg">
          <Typography variant="body-l" className="text-grey-60 ">
            With family leadership, a skilled management team, and the support
            of 1000+ colleagues, we serve over 18,000+ retailers with respect
            and trust.
          </Typography>
        </div>
        <div>
          <Typography variant="body-l" className="text-grey-60 ">
            The Dhamecha Group is led by the second generation of our family,
            Pradip and Manish Dhamecha, and brother-in-law Mukesh Vithlani. In
            2022 the family welcomed third generation family member, Anand
            Dhamecha, into the business. Staying true to our founding principles
            of competitive prices, product availability, and friendly service,
            we continue to put retailers first. Each depot is guided by a
            dedicated General Manager, making Dhamecha a great place to shop and
            a great place to work.
          </Typography>
        </div>
      </div>
    </div>
  );
}
