"use client";
import React from "react";
import Link from "next/link";
import clsx from "clsx";
import Typography from "../typography";

type ButtonProps = {
    title: string;
    href?: string;
    onClick?: () => void;
    target?: string;
    className?: string;
    darkBGText?: boolean
};

const Button = ({
    title,
    href,
    onClick,
    target,
    className,
    darkBGText = false,
}: ButtonProps) => {
    const buttonClass = clsx(
        `cursor-pointer underline-link relative flex uppercase pb-1 items-center text-button-s`,
        darkBGText ? 'is--alt-light text-[var(--color-violet-5)]' : 'is--alt text-[var(--color-violet-40)]',
        className
    );

    const buttonContent = (
        <Typography variant="button-s">
            {title}
        </Typography>
    );

    // If onClick is provided, render as a button
    if (onClick) {
        return (
            <button
                onClick={onClick}
                className={buttonClass}
            >
                {buttonContent}
            </button>
        );
    }

    // If href is provided, render as a link
    return (
        <Link href={href || "#"} target={target}>
            <button className={buttonClass}>
                {buttonContent}
            </button>
        </Link>
    );
};

export default Button;