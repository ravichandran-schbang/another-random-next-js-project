'use client';

import Banner from "@/app/components/Banner";
import DownloadAppImage from "@/app/components/Home/downloadAppImage";
import SuccesStories from "@/app/components/sucessStories";
import WholeSalesPartners from "@/app/components/Home/wholeSalePartners";
import { FadeInReveal } from "../components/ScrollReveal";
import Testimonial from "../components/Testimonial";

export default function Home() {
    const pageData = {
        section_two: {
            id: 8,
            description: "",
            title: "For <i>retailers</i> ready to grow their <i>business</i> ",
            variant: "right",
            list_data: [
                {
                    id: 21,
                    text: "Trusted by independent retailers across the UK"
                },
                {
                    id: 22,
                    text: "Exclusive savings and perks for DMART members"
                }
            ],
            list_icon: {
                url: "./images/icons/list-icon.svg",
                alternativeText: null,
                mime: "image/svg",
                ext: ".svg"
            },
            section_cta: {
                id: 21,
                title: "Join Dhamecha",
                link: "/join-dhamecha"
            },
            section_character_desktop: {
                url: "./images/character1.png",
                alternativeText: null,
                mime: "image/png",
                ext: ".png"
            },
            section_character_mobile: {
                url: "./images/character1.png",
                alternativeText: null,
                mime: "image/png",
                ext: ".png"
            },
            backgroundType: "image",
            section_media_desktop: {
                id: 2,
                documentId: "h8nbr9rssy53gab069bx516t",
                url: "./images/ss2.png",
                alternativeText: null,
                mime: "image/png",
                ext: ".png",
                isUrlSigned: false
            },
            section_media_mobile: {
                id: 2,
                documentId: "h8nbr9rssy53gab069bx516t",
                url: "./images/ss2.png",
                alternativeText: null,
                mime: "image/png",
                ext: ".png",
                isUrlSigned: false
            }
        },
        section_four: {
            id: 7,
            title: "Success stories",
            sub_title_one: "See how retailers grow with DMART retailer club",
            sub_title_two: null,
            section_cta: {
                id: 23,
                title: "Learn about the club",
                link: "#"
            },
            success_stories: [
                {
                    id: 3,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    title: "Tickford Superstore",
                    slug: "#",
                    cta_title: "Read Full Story",
                    description: "With a renovated store and strong community ties, Tickford continues to grow its business using our Retail Club and Day 1 fascia.",
                    media_desktop: {
                        id: 2,
                        documentId: "h8nbr9rssy53gab069bx516t",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    media_mobile: {
                        id: 2,
                        documentId: "h8nbr9rssy53gab069bx516t",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },

                },
                {
                    id: 4,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    title: "Pravin Food & Wine",
                    slug: "#",
                    cta_title: "Read Full Story",
                    description: "Pravin Supermarket has grown its store by staying proactive, joining our Retail Club, revamping its shopfront, and utilising in-store promotions to drive footfall in a highly competitive area.",
                    media_desktop: {
                        id: 3,
                        documentId: "h8nbr9rssy53gab069bx516t",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    media_mobile: {
                        id: 3,
                        documentId: "h8nbr9rssy53gab069bx516t",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
                {
                    id: 5,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    title: "Corner Store Plus",
                    slug: "#",
                    cta_title: "Read Full Story",
                    description: "Small store, big dreams - expanded from corner shop to neighborhood favorite using our comprehensive retail support system.",
                    media_desktop: {
                        id: 3,
                        documentId: "h8nbr9rssy53gab069bx516t",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    media_mobile: {
                        id: 3,
                        documentId: "h8nbr9rssy53gab069bx516t",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
                {
                    id: 6,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    title: "Family Grocers United",
                    slug: "#",
                    cta_title: "Read Full Story",
                    description: "Three generations of retail excellence, now powered by modern POS systems and inventory management for sustainable growth.",
                    media_desktop: {
                        id: 4,
                        documentId: "h8nbr9rssy53gab069bx516t",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    media_mobile: {
                        id: 4,
                        documentId: "h8nbr9rssy53gab069bx516t",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
            ],
            darkBG: true,
        },
        section_six: {
            id: 7,
            description: "We've been serving independent retailers for almost five decades with reliable prices, trusted partnerships and the scale of a wholesale leader.",
            title: "Built for <i>retailers</i> Trusted for <i>generations</i>",
            variant: "center",
            section_cta: {
                id: 21,
                title: "Join Dhamecha",
                link: "/join-dhamecha"
            },
            backgroundType: "video",
            section_media_desktop: {
                id: 2,
                documentId: "h8nbr9rssy53gab069bx516t",
                url: "./video/hero-video.mp4",
                alternativeText: null,
                mime: "video/mp4",
                ext: ".mp4",
                isUrlSigned: false
            },
            section_media_mobile: {
                id: 2,
                documentId: "h8nbr9rssy53gab069bx516t",
                url: "https://d2zauhv9s4ytmi.cloudfront.net/dummy_image_f2c3ef6449.png",
                alternativeText: null,
                mime: "image/png",
                ext: ".png",
                isUrlSigned: false
            }
        },
        section_three: {
            id: 8,
            title: "Testimonials",
            sub_title_one: "Hear it from our retailers",
            testimonialData: [
                {
                    id: 24,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    name: "Nazir & Farah",
                    companyName: "Croydon",
                    desgination: "Suppiler",
                    description: `<span style="color:#6D52AD;">We’ve been with Dhamecha for over 8 years. We’ve grown from one shop to two</span>, and part of that success is because we had access to brands, promotions, and clear support. The POS displays definitely bring in footfall.`,
                    desktop_image: {
                        id: 12,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    mobile_image: {
                        id: 10,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
                {
                    id: 25,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    name: "Nazir & Farah",
                    companyName: "Croydon",
                    desgination: "Suppiler",
                    description: "We’ve been with Dhamecha for over 8 years. We’ve grown from one shop to two, and part of that success is because we had access to brands, promotions, and clear support. The POS displays definitely bring in footfall.",
                    desktop_image: {
                        id: 12,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    mobile_image: {
                        id: 10,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
                {
                    id: 26,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    name: "Nazir & Farah",
                    companyName: "Croydon",
                    desgination: "Suppiler",
                    description: "We’ve been with Dhamecha for over 8 years. We’ve grown from one shop to two, and part of that success is because we had access to brands, promotions, and clear support. The POS displays definitely bring in footfall.",
                    desktop_image: {
                        id: 12,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    mobile_image: {
                        id: 10,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
                {
                    id: 27,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    name: "Nazir & Farah",
                    companyName: "Croydon",
                    desgination: "Suppiler",
                    description: "We’ve been with Dhamecha for over 8 years. We’ve grown from one shop to two, and part of that success is because we had access to brands, promotions, and clear support. The POS displays definitely bring in footfall.",
                    desktop_image: {
                        id: 12,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    mobile_image: {
                        id: 10,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
                {
                    id: 28,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    name: "Nazir & Farah",
                    companyName: "Croydon",
                    desgination: "Suppiler",
                    description: "We’ve been with Dhamecha for over 8 years. We’ve grown from one shop to two, and part of that success is because we had access to brands, promotions, and clear support. The POS displays definitely bring in footfall.",
                    desktop_image: {
                        id: 12,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    mobile_image: {
                        id: 10,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
                {
                    id: 29,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    name: "Nazir & Farah",
                    companyName: "Croydon",
                    desgination: "Suppiler",
                    description: "We’ve been with Dhamecha for over 8 years. We’ve grown from one shop to two, and part of that success is because we had access to brands, promotions, and clear support. The POS displays definitely bring in footfall.",
                    desktop_image: {
                        id: 12,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    mobile_image: {
                        id: 10,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
                {
                    id: 30,
                    documentId: "vijmfl037v7xdixj9cxy4jaf",
                    name: "Nazir & Farah",
                    companyName: "Croydon",
                    desgination: "Suppiler",
                    description: "We’ve been with Dhamecha for over 8 years. We’ve grown from one shop to two, and part of that success is because we had access to brands, promotions, and clear support. The POS displays definitely bring in footfall.",
                    desktop_image: {
                        id: 12,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    },
                    mobile_image: {
                        id: 10,
                        documentId: "sdvsvsvsdvdcAVSDV@evsv",
                        url: "/slide1.png",
                        alternativeText: null,
                        mime: "image/png",
                        ext: ".png",
                        isUrlSigned: false
                    }
                },
            ]
        },
    }

    return (
        <div className="min-h-screen mt-[105px] lg:mt-[120px]">
            <div className="w-full px-[20px] md:px-[40px] mx-auto !pt-[20px] !pb-[40px] !lg:pb-[60px]">
                {/* Video Banner Section */}
                <FadeInReveal>
                    <Banner data={pageData.section_two} />
                </FadeInReveal>
            </div>

            <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
                <FadeInReveal>
                    <WholeSalesPartners />
                </FadeInReveal>
            </div>

            <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">
                <FadeInReveal>
                    <Testimonial data={pageData.section_three}></Testimonial>
                </FadeInReveal>
            </div>

            <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px] bg-[var(--color-violet-80)]">
                {/* Video Banner Section */}
                <FadeInReveal>
                    <Banner data={pageData.section_six} />
                </FadeInReveal>
            </div>

            <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px] bg-[var(--color-violet-80)]">
                {/* Success Stories Section */}
                <FadeInReveal>
                    <SuccesStories data={pageData.section_four} />
                </FadeInReveal>
            </div>
            <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]">

                <FadeInReveal>
                    <Banner data={pageData.section_two} />
                </FadeInReveal>
            </div>

            <div className=" !pt-[40px] lg:!pt-[60px]">
                {/* Download App Section */}
                <FadeInReveal>
                    <DownloadAppImage />
                </FadeInReveal>
            </div>
        </div>
    );
}