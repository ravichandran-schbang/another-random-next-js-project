'use client';
import Image from "next/image";
import Link from "next/link";
// import { useFadeIn, useSlideInLeft, useSlideInRight } from "@/app/hooks/useGSAPAnimation";
import { TypewriterReveal, FadeInReveal } from "./components/ScrollReveal";

export default function Home() {
  // const logoRef = useFadeIn(1, 0.2);
  // const textRef = useSlideInLeft(1, 0.4);
  // const buttonsRef = useSlideInRight(1, 0.6);
  // const footerRef = useFadeIn(1, 0.8);

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <FadeInReveal>
          <Image
            className=""
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
          />
        </FadeInReveal>
        
        <TypewriterReveal
        
          className="list-inside list-decimal text-sm/6 text-center sm:text-left"
          delay={0.4}
          stagger={0.1}
        >
          <li className="mb-2 tracking-[-.01em] font-ptSerif text--red-10">
            Get started by editing{" "}
            <code className="bg-black/[.05] px-1 py-0.5 rounded">
              src/app/page.tsx
            </code>
            .
          </li>
          <li className="tracking-[-.01em]">
            Save and see your changes instantly.
          </li>
        </TypewriterReveal>

        <FadeInReveal
          
          className="flex gap-4 items-center flex-col sm:flex-row"
          delay={0.6}
        >
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </FadeInReveal>

        <FadeInReveal
           
          className="mt-8 p-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-lg"
          delay={0.8}
        >
          <h2 className="text-2xl font-bold mb-2">🎉 GSAP is Ready!</h2>
          <p className="mb-4">Your project now has powerful GSAP animations integrated.</p>
          <Link
            href="/scroll-reveal-demo"
            className="inline-block bg-purple-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-purple-700 transition-colors duration-300"
          >
            View Complete Animation Demo →
          </Link>
        </FadeInReveal>
      </main>
      
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <FadeInReveal  delay={1}>
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/file.svg"
              alt="File icon"
              width={16}
              height={16}
            />
            Learn
          </a>
        </FadeInReveal>
        
        <FadeInReveal  delay={1.1}>
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/window.svg"
              alt="Window icon"
              width={16}
              height={16}
            />
            Examples
          </a>
        </FadeInReveal>
        
        <FadeInReveal  delay={1.2}>
          <a
            className="flex items-center gap-2 hover:underline hover:underline-offset-4"
            href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              aria-hidden
              src="/globe.svg"
              alt="Globe icon"
              width={16}
              height={16}
            />
            Go to nextjs.org →
          </a>
        </FadeInReveal>
      </footer>
    </div>
  );
}
