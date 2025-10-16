import React from "react";
import { FadeInReveal, SplitTextReveal, WordReveal } from "../ScrollReveal";
import Typography from "../typography";
import Button from "../ui/buttonAnimation";
import Button2 from "../ui/ButtonLineAnimation";
import ProductDetailCard from "../ProductDetailCard";

export default function ProductBestseller() {
  return (
    <div className="w-full custom-container mx-auto">
      <div className="flex justify-between mb-[56px]">
        <div className="md:flex flex-col gap-2">
          <SplitTextReveal splitType="words" stagger={0.05}>
            <Typography variant="h2-s" className="text-[var(--color-grey-60)]">
              Bestsellers in Demand
            </Typography>
          </SplitTextReveal>
          <WordReveal stagger={0.1} duration={0.6}>
            <Typography variant="h2-m">
              Stock the Favourites, Guaranteed Sales
            </Typography>
          </WordReveal>
        </div>
        <div className=" md:flex items-end">
          <FadeInReveal>
            <Button darkBGText={false} title={"Become a Retailer With Us"} />
          </FadeInReveal>
        </div>
      </div>

      {["Alcohol", "Confectionery", "Bakery & Snacks", "Grocery"]?.map((item, index) => (
        <div className="mb-[80px]" key={index}>
          <div className="flex justify-between mb-[24Px]">
            <div className="flex flex-col gap-2">
              <WordReveal stagger={0.1} duration={0.6}>
                <Typography variant="h2-m" className="font-Semibold">
                  {item}
                </Typography>
              </WordReveal>
            </div>
            <div className="hidden md:flex items-end">
              <FadeInReveal>
                <Button2 title="SEE ALL" />
              </FadeInReveal>
            </div>
          </div>

          <div className="w-full grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map((index) => (
              <div key={index}>
                <ProductDetailCard key={index} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
