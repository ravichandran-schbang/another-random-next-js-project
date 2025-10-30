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

export type RetailerCaseStudyProps = {
  title: string;
  slug: string;
  short_description: string;
  section_one: {
    section_media_desktop: { url: string; alternativeText: string };
    section_media_mobile: { url: string; alternativeText: string };
  };
}[];

export type CaseStudyInnerProps = {
  data: {
    title: string;
    short_description: string;
    content_table_title: string;
    member_of: string;
    tableOfContents: string[];
    share_title: string;
    related_case_studies: RetailerCaseStudyProps;
    section_one: {
      content_sections: {
        title: string;
        description: string;
      }[];
      section_media_desktop: { url: string; alternativeText: string };
      section_media_mobile: { url: string; alternativeText: string };
    };
    section_three: {
      title: string;
      sub_title_one: string;
      section_cta: {
        title: string;
        link: string;
      };
    };
    social_fields: {
      title: string;
      icon: {
        url: string;
        alternativeText: string;
      };
      link: string;
    }[];
  };
};
