import Image from "next/image";
import React from "react";
import Typography from "./typography";
import { SplitTextReveal } from "./ScrollReveal";

export default function ProductDetailCard() {
  return (
    <div className="bg-white shadow-[0_1px_12px_0_rgba(0,0,0,0.08)] rounded-2xl p-5 relative border-2 border-grey-10">
      <div className="absolute left-0 top-0 bg-violet-5 rounded-br-xl">
        <Typography
          variant="h2-s"
          className="uppercase text-violet-80 tracking-[1.96px] py-[6px] px-[10px]"
        >
          Bestseller
        </Typography>
      </div>
      <div className="h-[178px] w-full mb-6">
        <Image
          src="/images/product.png"
          alt="Product Image"
          width={200}
          height={200}
          className="mx-auto h-full"
        />
      </div>
      <div>
        <SplitTextReveal className="text-center">
          <Typography variant="body-m" className="text-center">
            Budweiser Budvar NRB
          </Typography>
        </SplitTextReveal>

        <SplitTextReveal className="text-center" delay={0.1}>
          <Typography variant="body-xs" className="text-center text-grey-40">
            Product Code: 103656
          </Typography>
        </SplitTextReveal>

        <SplitTextReveal
          splitType="words"
          className="flex justify-center overflow-hidden"
        >
          <div className="flex justify-center mt-4">
            <div className="bg-violet-5 py-1 px-4 rounded-md inline-block">
              <p className="text-violet-80 text-sm text-center">24 x 330ml</p>
            </div>
          </div>
        </SplitTextReveal>
      </div>
    </div>
  );
}
