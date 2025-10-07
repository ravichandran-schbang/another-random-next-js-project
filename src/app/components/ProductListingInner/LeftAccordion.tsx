"use client";
import React, { useState } from "react";
import Accordion from "../Accordion";
import clsx from "clsx";
import { ArrowBigDown, ArrowBigUp } from "lucide-react";

type LeftAccordionProps = {
  setactiveProduct: React.Dispatch<React.SetStateAction<string>>;
  activeProduct: string;
};

export default function LeftAccordion({
  setactiveProduct,
  activeProduct,
}: LeftAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const data = [
    {
      title: "SOFT DRINKS",
      count: 170,
      data: [
        {
          title: "All",
        },
        {
          title: "Bestsellers",
        },
        {
          title: "Wines",
        },
        {
          title: "Ciders",
        },
        {
          title: "Beers",
        },
      ],
    },
    {
      title: "ALCOHOL",
      data: [
        {
          title: "All",
        },
        {
          title: "Bestsellers",
        },
        {
          title: "Wines",
        },
        {
          title: "Ciders",
        },
        {
          title: "Beers",
        },
      ],
    },
    {
      title: "CONFECTIONARY",
      data: [
        {
          title: "All",
        },
        {
          title: "Bestsellers",
        },
        {
          title: "Wines",
        },
        {
          title: "Ciders",
        },
        {
          title: "Beers",
        },
      ],
    },
    {
      title: "BAKERY & SNACKS",
      data: [
        {
          title: "All",
        },
        {
          title: "Bestsellers",
        },
        {
          title: "Wines",
        },
        {
          title: "Ciders",
        },
        {
          title: "Beers",
        },
      ],
    },
    {
      title: "GROCERY",
      data: [],
    },
    {
      title: "CHILLED & FROZEN",
      data: [],
    },
    {
      title: "HOUSEHOLD",
      data: [],
    },
    {
      title: "HEALTH & BEAUTY",
      data: [],
    },
    {
      title: "BABY CARE",
      data: [],
    },
    {
      title: "PET CARE",
      data: [],
    },
    {
      title: "STATIONARY & MORE",
      data: [],
    },
  ];

  return (
    <div className="w-[20%] sticky top-[160px] h-full pb-10">
      {data?.map((item, index) => (
        <div key={"accordion" + index}>
          <Accordion
            title={item?.title}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
          >
            {item?.data?.map((items, index2) => (
              <p
                className={clsx(
                  `pb-4 cursor-pointer text-[#959595]`,
                  activeProduct === items?.title && "text-violet-80 font-medium"
                )}
                key={"innertab_" + index2}
                onClick={() => setactiveProduct(items?.title)}
              >
                {items?.title}
              </p>
            ))}
          </Accordion>
        </div>
      ))}
    </div>
  );
}
