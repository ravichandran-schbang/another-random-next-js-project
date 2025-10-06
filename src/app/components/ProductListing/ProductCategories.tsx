import React from "react";
import Typography from "../typography";
import Image from "next/image";

export default function ProductCategories() {
  return (
    <div className="w-full custom-container mx-auto mt-[140px]">
      <div className="w-full">
        <Typography variant="h3" className="">
          A One-Stop Depot for Every Shelf in Your Store
        </Typography>
        <Typography variant="body-m" className="mt-4 max-w-[600px]">
          Browse 15,000+ products from trusted brands to everyday essentials —
          with fresh deals always in stock.
        </Typography>
      </div>
      <div className="w-full flex">
        {[1,2,3,4,5,6,7].map((item,index)=>(
            <div className="bg-[#E3D8FF] rounded-[16px] w-[120px] h-[160px] lg:w-[184px] lg:h-[184px] flex flex-col items-center justify-center mx-2 lg:mx-4" key={index}>
                <Image src={"/soft drinks.png"} width={184} height={184} alt="#"/>
                <Typography variant="body-l" className="mt-4">Beverages</Typography>
            </div>
        ))}
      </div>
    </div>
  );
}
