"use client";
import React from "react";
import Link from "next/link";
import clsx from "clsx";
import Typography from "../typography";

type ButtonProps = {
    title: string;
    href?: string;
    target?: string;
    className?: string;
    darkBGText?: boolean
};

const Button = ({
    title,
    href = "#",
    target,
    className,
    darkBGText = false,
}: ButtonProps) => {

    return (
        <Link href={href} target={target}>
            <button
                className={clsx(
                    `cursor-pointer underline-link relative  flex uppercase  pb-1 items-center text-button-s `,
                    darkBGText ? 'is--alt-light text-[var(--color-violet-5)]' : 'is--alt text-[var(--color-violet-40)]',
                    className
                )}
            >
                <Typography variant="button-s">
                    {title}
                </Typography>
            </button>
        </Link>
    );
};

export default Button;