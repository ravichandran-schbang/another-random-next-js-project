import React, { forwardRef } from "react";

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
    | "section-tag"
    | "stat-label";

// Define element mapping for better type safety
type ElementMap = {
    h1: HTMLHeadingElement;
    h2: HTMLHeadingElement;
    h3: HTMLHeadingElement;
    p: HTMLParagraphElement;
    span: HTMLSpanElement;
};

type TagName = keyof ElementMap;

// Helper function to determine the tag based on variant
function getTagFromVariant(variant: Variant): TagName {
    if (variant.startsWith("body") || variant === "nav") {
        return "p";
    } else if (variant.startsWith("h")) {
        const tag = variant.split("-")[0] as "h1" | "h2" | "h3";
        return tag;
    } else {
        return "span";
    }
}

// Helper type to get the correct element type based on variant
type ElementTypeFromVariant<V extends Variant> =
    V extends "h1" | "h1-italic" ? HTMLHeadingElement :
    V extends "h2-l" | "h2-l-italic" | "h2-m" | "h2-s" ? HTMLHeadingElement :
    V extends "h3" ? HTMLHeadingElement :
    V extends "body" | "body-xl" | "body-l" | "body-l-bold" | "body-m" | "body-s" | "body-xs" | "nav" ? HTMLParagraphElement :
    HTMLSpanElement;

// Base props without ref
type BaseTypographyProps<V extends Variant = Variant> = {
    variant: V;
    children?: React.ReactNode;
    className?: string;
    dangerouslySetInnerHTML?: { __html: string };
} & Omit<React.HTMLAttributes<ElementTypeFromVariant<V>>, 'className' | 'children' | 'dangerouslySetInnerHTML'>;

// Full props with ref
export type TypographyProps<V extends Variant = Variant> = BaseTypographyProps<V>;

const styles: Record<Variant, string> = {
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
    "section-tag": "section-tag text-section-tag",
};

// Helper type to get the element type from tag name
type ElementFromTag<T extends TagName> = ElementMap[T];

// Create a properly typed forwardRef component
const Typography = forwardRef<HTMLElement, TypographyProps>(
    function Typography(
        { variant, className = "", children, dangerouslySetInnerHTML, ...props },
        ref
    ) {
        const Tag = getTagFromVariant(variant);
        const combinedClassName = `${styles[variant]} ${className}`.trim();

        if (dangerouslySetInnerHTML) {
            return React.createElement(Tag, {
                ref: ref as React.Ref<ElementFromTag<typeof Tag>>,
                className: combinedClassName,
                dangerouslySetInnerHTML,
                ...props,
            });
        }

        return React.createElement(
            Tag,
            {
                ref: ref as React.Ref<ElementFromTag<typeof Tag>>,
                className: combinedClassName,
                ...props,
            },
            children
        );
    }
);

Typography.displayName = "Typography";

export default Typography;