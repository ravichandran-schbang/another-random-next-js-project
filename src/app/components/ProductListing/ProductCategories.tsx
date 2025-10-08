import React from "react";
import Typography from "../typography";
import Image from "next/image";

export default function ProductCategories() {
  return (
    <div className="w-full custom-container mx-auto">
      <div className="w-full">
        <Typography variant="h3" className="">
          A One-Stop Depot for Every Shelf in Your Store
        </Typography>
        <Typography variant="body-m" className="mt-4 max-w-[600px]">
          Browse 15,000+ products from trusted brands to everyday essentials —
          with fresh deals always in stock.
        </Typography>
      </div>
      <div className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 lg:gap-[25px] gap-y-[48px] mt-10 lg:mt-[48px]">
        {[" Soft Drinks", "Alcohol", "Confectionery", "Bakery & Snacks", "Grocery", "Chilled & Frozen", "Household","Health & Beauty","Baby Care","Pet Care","Stationary & More"].map((item, index) => (
          <div
            className=" rounded-[16px] flex flex-col items-center justify-center"
            key={index}
          >
            <div className="bg-violet-5 h-[184px] rounded-[26px]">
              <Image
                src={"/soft drinks.png"}
                width={184}
                height={184}
                alt="#"
                className="w-full h-full object-contain"
              />
            </div>

            <Typography variant="body-l" className="mt-[10px] font-workSans font-semibold">
             {item}
            </Typography>
          </div>
        ))}
      </div>
    </div>
  );
}
