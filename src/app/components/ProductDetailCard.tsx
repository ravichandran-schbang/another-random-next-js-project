import Image from "next/image";
import React from "react";
import Typography from "./typography";
import { SplitTextReveal } from "./ScrollReveal";

interface ProductDetailCardProps {
  productCode?: number;
  imageUrl?: string | null;
  description?: string | null;
  packageDescription?: string;
  promotionName?: string | null;
  unitOfSelling?: number;
}

export default function ProductDetailCard({
  productCode,
  imageUrl,
  description,
  packageDescription,
  // promotionName,
  unitOfSelling
}: ProductDetailCardProps) {
  return (
    <div className="h-full flex flex-col justify-between bg-white shadow-[0_1px_12px_0_rgba(0,0,0,0.08)] rounded-2xl p-3.5 md:p-5 relative border-2 border-grey-10">
      {/* {promotionName && (
        <div className="absolute left-0 top-0 bg-violet-5 rounded-br-xl">
          <Typography
            variant="h2-s"
            className="uppercase text-violet-80 tracking-[1.96px] py-[6px] px-[10px]"
          >
            {promotionName}
          </Typography>
        </div>
      )} */}

      <div className="h-[135px] lg:h-[178px] w-full mb-3 md:mb-6 flex items-center justify-center">
        <Image
          src={imageUrl || "/images/product.png"}
          alt={description || "Product Image"}
          width={200}
          height={200}
          className="mx-auto h-full object-contain"
        />
      </div>

      <div className="flex flex-col justify-between gap-4">
        <div className="">
          <SplitTextReveal className="text-center mb-0.5" delay={0.1}>
            <Typography variant="body-xs" className="text-center text-grey-40">
              Product Code: {productCode}
            </Typography>
          </SplitTextReveal>

          <SplitTextReveal className="text-center">
            <div className="!hidden lg:!block">
              <Typography variant="body-m" className="text-center">
                {description || "Product Name"}
              </Typography>
            </div>
            <div className="lg:!hidden">
              <Typography variant="body-s" className="text-center font-semibold">
                {description || "Product Name"}
              </Typography>
            </div>

          </SplitTextReveal>
        </div>



        {packageDescription && (
          <SplitTextReveal
            splitType="words"
            className="flex justify-center overflow-hidden"
          >
            <div className="flex justify-center mt-4">
              <div className="bg-violet-5 py-1 px-4 rounded-md inline-block">
                <Typography variant="body-xs" className="text-[var(--color-violet-80)]">{unitOfSelling} x {packageDescription}</Typography>
              </div>
            </div>
          </SplitTextReveal>
        )}
      </div>
    </div>
  );
}