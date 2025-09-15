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
};

const Button = ({
    title,
    href = "#",
    target,
    className,
}: ButtonProps) => {

    return (
        <Link href={href} target={target}>
            <button
                className={clsx(
                    `cursor-pointer underline-link relative is--alt flex  pb-2 items-center text-button-s text-[var(--color-violet-40)]`,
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