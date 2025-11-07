// Base Media Types
export interface MediaFile {
    url: string;
    alternativeText: string | null;
    mime: string;
}

// Section Elements
export interface SectionLogo {
    url: string;
}

export interface SectionCTA {
    title: string;
    link: string;
}

export interface SectionPointer {
    id: number;
    text: string;
}

// Banner Layout Variants
export type BannerVariant = "center" | "right";

// Background Types
export type BackgroundType = "video" | "image";

// Main Banner Data Interface
export interface BannerData {
    id: number;
    title: string;
    sub_title: string;
    description: string;
    variant: BannerVariant;
    background_type: BackgroundType;
    section_logo?: SectionLogo;
    section_cta?: SectionCTA;
    section_media_desktop: MediaFile;
    section_media_mobile: MediaFile;
    section_pointers?: SectionPointer[];
    list_icon?: MediaFile;
}

// Component Props
export interface BannerProps {
    data: BannerData;
    heroBanner?: boolean;
    roundedEdge?: boolean;
    className?: string;
    mainClassName?: string;
    centerVariantDesc?: string;
}

// Variant-specific Props
export interface CenterVariantProps {
    data: BannerData;
    buttonRef: React.RefObject<HTMLDivElement | null>;
    heroBanner?: boolean;
    centerVariantDesc?: string;
}

export interface RightVariantProps {
    data: BannerData;
    buttonRef: React.RefObject<HTMLDivElement | null>;
    listRef: React.RefObject<HTMLUListElement | null>;
}

// Utility Types for extensibility
export type BannerDataPartial = Partial<BannerData>;

export type RequiredBannerFields = Pick<
    BannerData,
    "id" | "title" | "variant" | "background_type" | "section_media_desktop" | "section_media_mobile"
>;

// Type Guards for runtime checking
export const isCenterVariant = (variant: BannerVariant): variant is "center" => {
    return variant === "center";
};

export const isRightVariant = (variant: BannerVariant): variant is "right" => {
    return variant === "right";
};

export const isVideoBackground = (type: BackgroundType): type is "video" => {
    return type === "video";
};

export const isImageBackground = (type: BackgroundType): type is "image" => {
    return type === "image";
};

// Validation helper types
export interface BannerValidation {
    isValid: boolean;
    errors: string[];
}

// Animation refs type
export interface BannerRefs {
    buttonRef: React.RefObject<HTMLDivElement | null>;
    listRef: React.RefObject<HTMLUListElement | null>;
    characterRef: React.RefObject<HTMLDivElement | null>;
}