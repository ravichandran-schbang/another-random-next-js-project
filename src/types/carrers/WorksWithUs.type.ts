export interface WorkWithUsData {
    title: string | null;
    sub_title: string | null;
    section_id: string | null;
    section_cards: Array<{
        title: string | null;
        description: string | null;
        logo: {
            url: string;
        }
    }>
}