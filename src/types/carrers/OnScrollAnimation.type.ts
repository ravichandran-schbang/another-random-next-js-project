export interface DisplayData {
    description: string | null;
    section_id: string | null;
    section_medias_mobile: Array<{
        url: string;
    }>
    section_medias_desktop: Array<{
        url: string;
    }>
}