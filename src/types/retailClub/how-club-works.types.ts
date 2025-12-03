export interface ClubWorksData {
    title?: string | null;
    sub_title_one?: string | null;
    section_accordions: Array<{
        tilte?: string | null;
        description?: string | null;
        cta_title?: string | null;
        cta_link?: string | null;
        media_desktop: {
            url?: string | null;
        }
        media_mobile: {
            url?: string;
        }
    }>
}