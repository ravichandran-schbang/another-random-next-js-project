"use client";
import clsx from "clsx";
import { Minus, Plus } from "lucide-react";
import { useState, useRef, useEffect } from "react";

type AccordionProps = {
  title: string;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  titleClassName?: string;
  buttonClassName?: string;
  contentClassName?: string;
  expandIcon?: React.ReactNode;
  isActive?: boolean;
};

export default function Accordion({
  title,
  children,
  isOpen,
  onToggle,
  titleClassName,
  buttonClassName,
  contentClassName,
  expandIcon,
  isActive
}: AccordionProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [children]);

  return (
    <div className="border-b border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className={clsx(
          "w-full px-4 py-3 flex items-center justify-between bg-white hover:bg-[var(--color-violet-5)] transition-colors cursor-pointer",
          isActive,
          buttonClassName
        )}
      >
        <span
          className={clsx(
            "font-medium font-workSans text-left text-sm text-grey-60 uppercase tracking-[1.96px]",
            titleClassName, isActive
          )}
        >
          {title}
        </span>
        {expandIcon ? (
          expandIcon
        ) : isOpen ? (
          <Minus
            className="w-5 h-5 transition-all duration-300"
            color="#501573"
          />
        ) : (
          <Plus
            className="w-5 h-5 transition-all duration-300"
            color="#501573"
          />
        )}
      </button>
      <div
        style={{
          height: isOpen ? `${height}px` : "0px",
          transition: "height 0.3s ease-in-out",
        }}
        className="overflow-hidden"
      >
        <div
          ref={contentRef}
          className={clsx("px-4 py-3 bg-white", contentClassName)}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
