"use client";
import Image from "next/image";
import React, { useCallback, useEffect, useState } from "react";
import { FadeInReveal, SplitTextReveal, WordReveal } from "../ScrollReveal";
import Typography from "../typography";
import Button from "../ui/ButtonLineAnimation";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CaseStudyCardsProps, ProductProps } from "@/types/case-study.type";

export default function CaseStudyCards({ data }: CaseStudyCardsProps) {
  const { title, sub_title } = data;

  const [products, setproducts] = useState<ProductProps | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const totalPages = 10;
  const pageSize = 5;

  const getProducts = useCallback(async () => {
    const response = await fetch(
      `/api/getCaseStudyProducts?page=${currentPage}&pageSize=${pageSize}`
    );

    const data = await response.json();
    setproducts(data || []);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentPage, pageSize]);

  useEffect(() => {
    getProducts();
  }, [getProducts]);

  return (
    <div className="pt-10 pb-20 lg:pb-25">
      {title && (
        <SplitTextReveal splitType="words" stagger={0.05}>
          <Typography variant="h2-s">{title}</Typography>
        </SplitTextReveal>
      )}

      {sub_title && (
        <WordReveal stagger={0.1} duration={0.6}>
          <Typography
            variant="h2-m"
            className="tracking-[-0.24px] md:tracking-[-0.4px] capitalize"
          >
            {sub_title}
          </Typography>
        </WordReveal>
      )}

      {products && products?.data?.length > 0 ? (
        <div className="mt-6 md:mt-[50px]" key={currentPage}>
          {products?.data?.map((item, index) => (
            <div key={"case_study_" + index}>
              <div className="flex flex-col-reverse lg:flex-row justify-between pb-10 md:pb-0">
                <div className="lg:w-[25%] flex flex-col justify-between">
                  <div>
                    {item?.title && (
                      <WordReveal stagger={0.1} duration={0.6} delay={0.6}>
                        <Typography
                          variant="h3"
                          className="tracking-[-0.24px] md:tracking-[-0.4px]"
                        >
                          {item?.title}
                        </Typography>
                      </WordReveal>
                    )}

                    {item?.short_description && (
                      <WordReveal stagger={0.02} duration={0.6} delay={1}>
                        <Typography
                          variant="body-m"
                          className="tracking-[-0.24px] md:tracking-[-0.64px] text-grey-40"
                        >
                          {item?.short_description}
                        </Typography>
                      </WordReveal>
                    )}
                  </div>

                  {item?.slug && (
                    <Button
                      title={item?.cta_title}
                      className="uppercase tracking-[1.96px] mt-4 lg:mt-0"
                      href={`/case-study/${item?.slug}`}
                    />
                  )}
                </div>

                {/* Desktop */}
                {item?.section_one?.section_media_desktop?.url && (
                  <FadeInReveal className="lg:w-[70%] h-[300px] lg:h-[438px] overflow-hidden rounded-3xl mb-4 lg:mb-0 hidden md:block">
                    <Image
                      src={item?.section_one?.section_media_desktop?.url}
                      alt={
                        item?.section_one?.section_media_desktop
                          ?.alternativeText || "case study"
                      }
                      width={600}
                      height={400}
                      className="w-full h-full object-cover object-center"
                    />
                  </FadeInReveal>
                )}

                {/* Mobile */}
                {item?.section_one?.section_media_mobile?.url && (
                  <FadeInReveal className="lg:w-[70%] h-[300px] lg:h-[438px] overflow-hidden rounded-3xl mb-4 lg:mb-0 block md:hidden">
                    <Image
                      src={item?.section_one?.section_media_mobile?.url}
                      alt={
                        item?.section_one?.section_media_mobile
                          ?.alternativeText || "case study"
                      }
                      width={600}
                      height={400}
                      className="w-full h-full object-cover object-center"
                    />
                  </FadeInReveal>
                )}
              </div>

              {products?.data?.length - 1 !== index && (
                <hr className="my-14 bg-violet-10 opacity-20 hidden md:block" />
              )}
            </div>
          ))}
        </div>
      ) : (
        <CaseStudySkeleton />
      )}

      <div className="w-[96%] md:w-[45%] mx-auto md:mt-14 hidden md:block">
        {products && products?.meta?.pagination?.pageCount > 1 && (
          <ResponsivePagination
            total={products?.meta?.pagination?.pageCount}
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
        )}
      </div>

      <FadeInReveal>
        <div className="flex md:hidden justify-between gap-x-4">
          {["Previous", "Next"]?.map((item, index) => (
            <button
              className="border-2 border-violet-40 py-4 w-full rounded-full uppercase text-violet-40 tracking-[1px] flex items-center justify-center gap-x-2 text-base font-medium disabled:opacity-40"
              key={"item_" + index}
              disabled={
                (index === 0 && currentPage === 1) ||
                (index === 1 && currentPage === totalPages)
              }
              onClick={() => {
                if (index === 0) {
                  setCurrentPage(currentPage - 1);
                } else {
                  setCurrentPage(currentPage + 1);
                }
              }}
            >
              <div className="w-2 h-2 rounded-full bg-violet-10" />
              <p>{item}</p>
            </button>
          ))}
        </div>
      </FadeInReveal>
    </div>
  );
}

const CaseStudySkeleton = () => {
  return (
    <div className="mt-6 md:mt-[50px]">
      {[1, 2, 3].map((index) => (
        <div key={`skeleton_${index}`}>
          <div className="flex flex-col-reverse lg:flex-row justify-between pb-10 md:pb-0">
            {/* Left Content Section */}
            <div className="lg:w-[25%] flex flex-col justify-between">
              <div>
                {/* Title Skeleton */}
                <div className="space-y-2 mb-4">
                  <div className="h-8 md:h-10 bg-gray-200 rounded-lg w-full animate-pulse"></div>
                  <div className="h-8 md:h-10 bg-gray-200 rounded-lg w-3/4 animate-pulse"></div>
                </div>

                {/* Description Skeleton */}
                <div className="space-y-2 mt-4">
                  <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-4/6 animate-pulse"></div>
                </div>
              </div>

              {/* Button Skeleton */}
              <div className="h-12 bg-gray-200 rounded-lg w-40 mt-4 lg:mt-0 animate-pulse"></div>
            </div>

            {/* Image Skeleton - Desktop */}
            <div className="lg:w-[70%] h-[300px] lg:h-[438px] bg-gray-200 rounded-3xl mb-4 lg:mb-0 animate-pulse"></div>
          </div>

          {/* Divider */}
          {index !== 3 && (
            <hr className="my-14 bg-gray-300 opacity-20 hidden md:block" />
          )}
        </div>
      ))}
    </div>
  );
};
