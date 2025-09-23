import React from "react";
import CaseStudyCards from "../components/CaseStudy/CaseStudyCards";
import { FadeInReveal } from "../components/ScrollReveal";

export default function page() {
  return (
    <div className="custom-container mt-[105px] lg:mt-[120px]">
      <FadeInReveal>
        <CaseStudyCards />
      </FadeInReveal>
    </div>
  );
}
