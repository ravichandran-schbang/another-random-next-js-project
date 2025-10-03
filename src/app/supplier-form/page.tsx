import React from "react";
import {
  FadeInReveal,
  SplitTextReveal,
  WordReveal,
} from "../components/ScrollReveal";
import Typography from "../components/typography";
import Image from "next/image";
import Form from "../components/SupplierForm/Form";
import FAQ from "../components/FAQ";

export default function page() {
  const pageData = {
    section_eight: {
      id: 3,
      title: "Commonly asked questions",
      section_accordions: [
        {
          id: 3,
          title: "How do I become a Dhamecha supplier?",
          description:
            "<div><span >How do I become a Dhamecha supplier?</span></div>",
        },
        {
          id: 4,
          title: "How do I become a Dhamecha supplier?",
          description:
            "<div><span >How do I become a Dhamecha supplier?</span></div>",
        },
        {
          id: 5,
          title: "How do I become a Dhamecha supplier?",
          description:
            "<div><span >How do I become a Dhamecha supplier?</span></div>",
        },
        {
          id: 6,
          title: "How do I become a Dhamecha supplier?",
          description:
            "<div><span >How do I become a Dhamecha supplier?</span></div>",
        },
        {
          id: 7,
          title: "How do I become a Dhamecha supplier?",
          description:
            "<div><span >How do I become a Dhamecha supplier?</span></div>",
        },
      ],
    },
  };

  return (
    <div className="custom-container mx-auto mt-[120px] lg:mt-[160px] mb-[80px] lg:mb-[120px]">
      <SplitTextReveal splitType="words" stagger={0.05}>
        <Typography variant="h2-s" className="tracking-[1.96px]">
          Supplier form
        </Typography>
      </SplitTextReveal>

      <WordReveal stagger={0.1} duration={0.6}>
        <Typography
          variant="h3"
          className="tracking-[-0.24px] md:tracking-[-0.4px] lg:max-w-[500px]"
        >
          Submit a Supplier Enquiry to Join the Dhamecha Network
        </Typography>
      </WordReveal>

      {/* Input Fields */}
      <div className="pt-6 lg:pt-[60px] pb-[80px] lg:pb-[180px] flex flex-col-reverse lg:flex-row justify-between">
        <Form />

        <FadeInReveal
          delay={0.8}
          className="lg:w-[40%] h-[294px] lg:h-[450px] xl:h-[820px] rounded-2xl outline-hidden mb-8 lg:mb-0"
        >
          <Image
            src={"/images/downloadBg.png"}
            alt="Banner"
            width={595}
            height={820}
            className="w-full h-full rounded-2xl object-cover"
          />
        </FadeInReveal>
      </div>

      <div>
        <SplitTextReveal splitType="words" stagger={0.05}>
          <Typography variant="h2-m">Commonly Asked Questions</Typography>
        </SplitTextReveal>

        <FadeInReveal className="mt-6 lg:mt-14">
          <FAQ data={pageData.section_eight} />
        </FadeInReveal>
      </div>
    </div>
  );
}
