// import ClubBenefits from "../components/RetailClub/ClubBenefits"
import RetailClubWorks from "@/app/components/RetailClub/HowClubWorks"
// import Banner from "../components/Banner"
import type { BannerData } from "@/types/Banner.type"
import WrapperData from "@/app/components/RetailClub/OnScrollDWrapper"

const BannerData: BannerData = {
    "id": 4,
    "variant": "center",
    "background_type": "image",
    "title": "Thrive as a Retailer With ",
    "sub_title": "the DMART Retail Club",
    "description": "We've been serving independent retailers for almost five decades, with reliable prices, trusted partnerships, and the scale of a wholesale leader ",
    "section_media_desktop": {
        "url": "/images/default-Img.png",
        "alternativeText": null,
        "mime": "image/webp",
    },
    "section_media_mobile": {
        "url": "/images/default-Img.png",
        "alternativeText": null,
        "mime": "image/webp",
    },
}

const clubBenefitsData = {
    "title": "Exclusive Club Benefits",
    "sub_title_one": "Where Your Store Finds",
    "sub_title_two": "Where Your Store Finds",
    "container_media_mobile": {
        "url": "/images/DefaultImage.png",
    },
    "container_media_desktop": {
        "url": "/images/DefaultImage.png",
    },
    "section_cards": [
        {
            "tilte": "Rewarding loyalty with greater value",
            "description": "DMART Retail Club is built on long-standing relationships, providing differentiated benefits that secure long-term growth for your store.",
            "cta_title": null,
            "cta_link": null,
            "media_desktop": {
                "url": "/images/DefaultImage.png",
            },
            "media_mobile": {
                "url": "/images/DefaultImage.png",
            }
        },
        {
            "tilte": "Rewarding loyalty with greater value",
            "description": "DMART Retail Club is built on long-standing relationships, providing differentiated benefits that secure long-term growth for your store.",
            "cta_title": null,
            "cta_link": null,
            "media_desktop": {
                "url": "/images/DefaultImage.png",
            },
            "media_mobile": {
                "url": "/images/DefaultImage.png",
            }
        },
        {
            "tilte": "Rewarding loyalty with greater value",
            "description": "DMART Retail Club is built on long-standing relationships, providing differentiated benefits that secure long-term growth for your store.",
            "cta_title": null,
            "cta_link": null,
            "media_desktop": {
                "url": "/images/DefaultImage.png",
            },
            "media_mobile": {
                "url": "/images/DefaultImage.png",
            }
        },
        {
            "tilte": "Rewarding loyalty with greater value",
            "description": "DMART Retail Club is built on long-standing relationships, providing differentiated benefits that secure long-term growth for your store.",
            "cta_title": null,
            "cta_link": null,
            "media_desktop": {
                "url": "/images/DefaultImage.png",
            },
            "media_mobile": {
                "url": "/images/DefaultImage.png",
            }
        }
    ]
}

const RetailClubWorksData = {
    "title": "How The Club Works",
    "sub_title_one": "Your Path into  the DMART ",
    "section_accordions": [
        {
            "tilte": "Show consistent spending with Dhamecha",
            "description": "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis laudantium laboriosam ut perferendis? Culpa ratione nobis qui vel quaerat nesciunt.Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis laudantium laboriosam ut perferendis? Culpa ratione nobis qui vel quaerat nesciunt.",
            "cta_title": null,
            "cta_link": null,
            "media_desktop": {
                "url": "/images/default-img.png",
            },
            "media_mobile": {
                "url": "/images/DefaultImage.png",
            }
        },
        {
            "tilte": "Show consistent spending with Dhamecha",
            "description": "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis laudantium laboriosam ut perferendis? Culpa ratione nobis qui vel quaerat nesciunt.Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis laudantium laboriosam ut perferendis? Culpa ratione nobis qui vel quaerat nesciunt.",
            "cta_title": null,
            "cta_link": null,
            "media_desktop": {
                "url": "/images/DefaultImage.png",
            },
            "media_mobile": {
                "url": "/images/DefaultImage.png",
            }
        },
        {
            "tilte": "Show consistent spending with Dhamecha",
            "description": "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis laudantium laboriosam ut perferendis? Culpa ratione nobis qui vel quaerat nesciunt.Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis laudantium laboriosam ut perferendis? Culpa ratione nobis qui vel quaerat nesciunt.",
            "cta_title": null,
            "cta_link": null,
            "media_desktop": {
                "url": "/images/DefaultImage.png",
            },
            "media_mobile": {
                "url": "/images/DefaultImage.png",
            }
        }
    ]
}

export default async function Home() {
    return (
        <div className="w-full">

            <WrapperData BannerData={BannerData} clubBenefitsData={clubBenefitsData} />


            {
                (RetailClubWorksData.section_accordions && RetailClubWorksData.section_accordions.length > 0) ? <div className="custom-container mx-auto !pt-[40px] lg:!pt-[60px] !pb-[40px] lg:!pb-[60px]"><RetailClubWorks data={RetailClubWorksData} /> </div> : null
            }
        </div>
    )
}