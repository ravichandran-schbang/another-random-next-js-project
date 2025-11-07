"use client";
import React, { useState } from "react";
// import ProductDetailCard from "../ProductDetailCard";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Typography from "../typography";
import { FadeInReveal, SplitTextReveal } from "../ScrollReveal";

type ProductCardProps = {
  activeProduct: string;
};

export default function ProductsCards({ activeProduct }: ProductCardProps) {
  console.log(activeProduct, "activeProduct");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 40;

  return (
    <div className="w-[75%] mb-[120px]">
      <div>
        <div>
          <span className="text-grey-20 text-base font-inter">Products/</span>
          <span className="text-grey-20 text-base font-inter">Alcohol/</span>
          <span className="text-violet-80 font-medium text-base font-inter">
            Beers (138)
          </span>
        </div>

        <SplitTextReveal splitType="words" stagger={0.02}>
          <Typography variant="body-s" className="text-grey-60 pt-2 pb-6">
            Bests Our online catalogue showcases the variety of products we
            carry. Please note availability and pricing vary by depot and change
            daily. For latest offers, visit your local Dhamecha depot.eller
          </Typography>
        </SplitTextReveal>
      </div>

      {/* <div className="grid grid-cols-4 gap-x-5 gap-y-[30px] ">
        {[
          16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16,
          16, 16, 16,
        ]?.map((_, index) => (
          <FadeInReveal delay={index * 0.1} key={"product_" + index}>
            <ProductDetailCard />
          </FadeInReveal>
        ))}
      </div> */}
      <FadeInReveal className="w-[96%] md:w-[60%] mx-auto md:mt-14 hidden md:block">
        <ResponsivePagination
          total={totalPages}
          current={currentPage}
          onPageChange={(page) => setCurrentPage(page)}
          previousLabel={
            <span className="flex items-center gap-x-1 text-violet-40">
              <ChevronLeft color="#6D52AD" />
              Previous
            </span>
          }
          nextLabel={
            <span className="flex items-center gap-x-1 text-violet-40">
              Next
              <ChevronRight color="#6D52AD" />
            </span>
          }
        />
      </FadeInReveal>
    </div>
  );
}
