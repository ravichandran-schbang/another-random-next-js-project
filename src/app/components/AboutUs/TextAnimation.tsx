"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function TextAnimation() {
   const textRef = useRef<HTMLParagraphElement | null>(null); // Add type

  useEffect(() => {
    const textElement = textRef.current;
     if (!textElement) return;
    console.log(textElement)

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
      <p
        ref={textRef}
        className="max-w-[1060px] mx-auto text-center leading-relaxed text-[25px]"
      >
        Since 1976, Dhamecha has grown from a small family business into one of
        the UK’s leading wholesalers. What started with a single depot is today
        a network of 13 across the UK. Through it all, our commitment to putting
        your business first remains unchanged.
      </p>
    </div>
  );
}
