import React from "react";
import type { JSX } from "react";

type TypographyProps = {
    variant:
    | "h1"
    | "h1-italic"
    | "h2-l"
    | "h2-l-italic"
    | "h2-m"
    | "h2-s"
    | "h3"
    | "body"
    | "body-xl"
    | "body-l"
    | "body-m"
    | "body-s"
    | "button-m"
    | "button-s"
    | "caption"
    | "stat-number"
    | "stat-label";
    children: React.ReactNode;
    className?: string;
};

const styles: Record<string, string> = {
    // Headings
    "h1": "h1",
    "h1-italic": "h1-italic",
    "h2-l": "h2-l",
    "h2-l-italic": "h2-l-italic",
    "h2-m": "h2-m",
    "h2-s": "h2-s",
    "h3": "h3",

    // Body text
    "body": "body",
    "body-xl": "body-xl",
    "body-l": "body-l",
    "body-m": "body-m",
    "body-s": "body-s",

    // UI Elements
    "button-m": "button-m",
    "button-s": "button-s",
    "caption": "caption",

    // Stat
    "stat-number": "stat-number",
    "stat-label": "stat-label",
};

export default function Typography({
    variant,
    children,
    className = "",
}: TypographyProps) {
    let Tag: keyof JSX.IntrinsicElements;

    if (variant.startsWith("body") || variant.startsWith("button") || variant === "caption") {
        Tag = "p";
    } else if (variant.startsWith("h")) {
        Tag = variant.split("-")[0] as keyof JSX.IntrinsicElements;
    } else {
        Tag = "span";
    }

    return <Tag className={`${styles[variant]} ${className}`}>{children}</Tag>;
}
