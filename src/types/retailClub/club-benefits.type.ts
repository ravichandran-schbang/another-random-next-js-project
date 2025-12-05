export interface ClubBenefitsData {
    title?: string | null;
    sub_title_one?: string | null;
    sub_title_two?: string | null;
    container_media_mobile: {
        url?: string;
    }
    container_media_desktop: {
        url?: string;
    }
    section_cards: Array<{
        tilte?: string;
        description?: string;
        cta_title?: string | null;
        cta_link?: string | null;
        media_desktop: {
            url?: string;
        }
        media_mobile: {
            url?: string;
        }
    }>
}