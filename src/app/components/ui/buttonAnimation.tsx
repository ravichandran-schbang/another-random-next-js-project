"use client";
import React from "react";
import Link from "next/link";
import clsx from "clsx";
import Typography from "../typography";

type ButtonProps = {
  title: string;
  href?: string | null;
  target?: string;
  darkBtn?: boolean;
  darkBGText?: boolean;
  className?: string;
  normalButton?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

const Button = ({
  title,
  href,
  target,
  darkBtn = false,
  darkBGText = false,
  className,
  normalButton,
  onClick,
  type = "button",
}: ButtonProps) => {
  const safeHref = href || "#";

  const variantStyles = {
    transparent: `dot-animation relative border-2 border-[var(--color-violet-40)] text-[var(--color-violet-40)] bg-transparent hover:text-white`,
    dark: `white-dot-animation border-[var(--color-violet-40)] text-white bg-[var(--color-violet-40)] hover:text-[var(--color-violet-40)]`,
  };

  const buttonClasses = clsx(
    `relative inline-flex items-center cursor-pointer px-[40px] py-[15px] whitespace-nowrap justify-center rounded-full uppercase overflow-hidden z-[1] transition-all duration-[800ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group`,
    darkBtn ? variantStyles["dark"] : variantStyles["transparent"],
    darkBGText
      ? "lg:!text-[var(--color-violet-5)]"
      : "text-[var(--color-violet-40)]",
    className
  );

  const buttonContent = <Typography variant="button-m">{title}</Typography>;

  // Render actual button for forms
  if (normalButton) {
    return (
      <button
        type={type}
        className={buttonClasses}
        onClick={onClick}
      >
        {buttonContent}
      </button>
    );
  }

  // Render link
  return (
    <Link href={safeHref} target={target}>
      <div className={buttonClasses}>
        {buttonContent}
      </div>
    </Link>
  );
};

export default Button;