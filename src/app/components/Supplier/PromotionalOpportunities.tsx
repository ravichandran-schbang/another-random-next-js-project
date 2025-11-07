import React from "react";
import Typography from "../typography";
import Image from "next/image";
import { FadeInReveal } from "../ScrollReveal";

interface Promotions {
    id: number;
    title: string;
    sub_title: string;
    section_cards: Array<{
        tilte: string;
        description: string;
        cta_title: string;
        cta_link: string;
        container_media_desktop?: {
            url: string;
        } | null;
        container_media_mobile?: {
            url: string;
        } | null;
        bg_media_desktop?: {
            url: string;
        } | null;
        bg_media_mobile?: {
            url: string;
        } | null;
    }>
}

interface PromotionsProps {
    data: Promotions;
}

const PromotionData: React.FC<PromotionsProps> = ({ data }) => {
    return (
        <>
            <FadeInReveal>
                <div className="w-full h-full">
                    <div className="section_title_wrapper mb-8">
                        <Typography variant="h2-s" className="mb-2.5 text-[var(--color-grey-60)]">{data?.title}</Typography>
                        <Typography variant="h2-m" className="">{data?.sub_title}</Typography>
                    </div>

                    <div className="main_card_wrapper flex flex-col md:flex-row h-full items-end gap-10">
                        {data.section_cards?.map((item, index) => {
                            const bgImageUrl = item.bg_media_desktop?.url || '/images/default-img.png';
                            const containerImageUrl = item.container_media_desktop?.url;
                            const totalCards = data.section_cards.length;
                            const isFirstCard = index === 0;
                            const isLastCard = index === totalCards - 1;

                            // Determine order classes for mobile reordering


                            return (
                                <div
                                    key={index}
                                    className={`card_container rounded-3xl h-[440px] md:h-[480px] w-full relative flex items-end overflow-hidden ${index == 0 ? 'order-2 lg:order-none' : index == 1 ? 'order-1 lg:order-none' : 'order-3 lg:order-none'} ${isFirstCard || isLastCard ? 'lg:mt-10' : 'lg:mb-10'
                                        }`}
                                >
                                    <Image
                                        width={400}
                                        height={450}
                                        className="h-full w-full absolute object-cover z-[-1]"
                                        alt=""
                                        src={bgImageUrl}
                                    />
                                    <div className={`flex flex-col w-full h-full items-center ${containerImageUrl ? 'justify-between' : 'justify-end'}`}>
                                        <div className="w-full p-6">
                                            <Typography variant="h2-s" className="mb-3 text-white">{item.tilte}</Typography>
                                            <Typography variant="body-m" className="text-white">{item.description}</Typography>
                                        </div>
                                        {containerImageUrl && (
                                            <Image
                                                width={330}
                                                height={200}
                                                alt=""
                                                className=" object-cover"
                                                src={containerImageUrl}
                                            />
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </FadeInReveal>
        </>
    )
}

export default PromotionData;