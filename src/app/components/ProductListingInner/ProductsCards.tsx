"use client";
import React, { useState } from "react";
import ProductDetailCard from "../ProductDetailCard";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductsCards() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 40;

  return (
    <div className="grid grid-cols-4 gap-x-5 gap-y-[30px] w-[75%] mb-[120px]">
      {[16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16]?.map((item, index) => (
        <ProductDetailCard />
      ))}

      <div className="w-[96%] md:w-[60%] mx-auto md:mt-14 hidden md:block">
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
      </div>
    </div>
  );
}
