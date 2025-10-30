import React from "react";

type Variant =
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
    | "body-l-bold"
    | "body-m"
    | "body-s"
    | "body-xs"
    | "button-m"
    | "button-s"
    | "nav"
    | "stat-number"
    | "stat-label";

type TypographyProps = React.HTMLAttributes<HTMLElement> & {
    variant: Variant;
    children?: React.ReactNode;
    className?: string;
    dangerouslySetInnerHTML?: { __html: string };
};

const styles: Record<string, string> = {
    "h1": "h1 text-h1",
    "h1-italic": "h1-italic text-h1-italic",
    "h2-l": "h2-l text-h2-l",
    "h2-l-italic": "h2-l-italic text-h2-l-italic",
    "h2-m": "m text-h2-m",
    "h2-s": "h2-s text-h2-s",
    "h3": "h3 text-h3",
    "body": "body text-body-xl",
    "body-xl": "body-xl text-body-xl",
    "body-l": "body-l text-body-l",
    "body-l-bold": "body-l-bold text-body-l-bold",
    "body-m": "body-m text-body-m",
    "body-s": "body-s text-body-s",
    "body-xs": "body-xs text-body-xs",
    "button-m": "button-m text-button-m",
    "button-s": "button-s text-button-s",
    "nav": "nav text-nav-item",
    "stat-number": "stat-number text-stat-number",
    "stat-label": "stat-label text-stat-label",
};

export default function Typography({
    variant,
    className,
    children,
    dangerouslySetInnerHTML,
    ...props
}: TypographyProps) {
    let Tag: "h1" | "h2" | "h3" | "p" | "span";

    if (variant.startsWith("body") || variant === "nav") {
        Tag = "p";
    } else if (variant.startsWith("h")) {
        Tag = variant.split("-")[0] as "h1" | "h2" | "h3";
    } else {
        Tag = "span";
    }

    if (dangerouslySetInnerHTML) {
        return (
            <Tag
                className={`${styles[variant]} ${className}`}
                dangerouslySetInnerHTML={dangerouslySetInnerHTML}
                {...props}
            />
        );
    }

    return (
        <Tag className={`${styles[variant]} ${className}`} {...props}>
            {children}
        </Tag>
    );
}
