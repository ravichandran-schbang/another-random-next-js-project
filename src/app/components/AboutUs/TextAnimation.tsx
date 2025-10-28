"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function TextAnimation({data}:{data:string}) {
   const textRef = useRef<HTMLParagraphElement | null>(null); // Add type

  useEffect(() => {
    const textElement = textRef.current;
     if (!textElement) return;

    // Split text into spans for each word
    const words = textElement.innerText.split(" ");
    textElement.innerHTML = words
      .map((word) => `<span class="word inline-block text-[#CCC]">${word}</span>`)
      .join(" ");

    const wordSpans = textElement.querySelectorAll(".word");

    // Animate word color one by one as you scroll
    gsap.to(wordSpans, {
      color: "#1E1E1E",
      ease: "none",
      stagger: {
        each: 0.1, // each word animates one after another
      },
      scrollTrigger: {
        trigger: textElement,
        start: "top 90%",
        end: "bottom 50%",
        scrub: true, // animation follows scroll
        markers: true, // remove later
      },
    });
  }, []);

  return (
    <div className="w-full">
     {data && <p
        ref={textRef}
        className="max-w-[1060px] mx-auto text-center leading-relaxed text-[25px]"
      >
        {data}
      </p>}
    </div>
  );
}
