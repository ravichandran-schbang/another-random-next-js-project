export type ProductProps = {
  data: {
    title: string;
    cta_title: string;
    slug: string;
    short_description: string;
    section_one: {
      section_media_desktop: { url: string; alternativeText: string };
      section_media_mobile: { url: string; alternativeText: string };
    };
  }[];
  meta: {
    pagination: {
      pageCount: number;
      total: number;
    };
  };
};

export type CaseStudyCardsProps = {
  data: {
    title: string;
    sub_title: string;
  };
};
