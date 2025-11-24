import React from "react";
import Typography from "../typography";
import Image from "next/image";
import LineButton from "@/app/components/ui/ButtonLineAnimation"


interface ContactUsData {
    section_address: {
        title: string;
        description: string;
        section_infos: Array<{
            text: string;
            image: {
                url: string;
            }
        }>
    },
    section_depots: {
        tilte: string;
        description: string;
        cta_title: string;
        cta_link: string;
    }
    section_faq: {
        tilte: string;
        description: string;
        cta_title: string;
        cta_link: string;
    }
}

interface ContactUsProp {
    data: ContactUsData;
}

const ContactData: React.FC<ContactUsProp> = ({ data }) => {
    return (
        <>
            <div className="flex flex-col lg:flex-row justify-between w-full gap-2.5">
                {
                    data.section_address.title ? (
                        <div className="w-full lg:w-[28%] xl:w-[28%]">
                            <Typography variant="body-xl" className="mb-3.5">{data.section_address.title}</Typography>
                            <Typography variant="body-m" className="mb-2.5">{data.section_address.description}</Typography>
                            {data.section_address.section_infos.map((item, index) => (
                                <div className="flex gap-2 items-center w-fit" key={index}>
                                    <Image
                                        src={item.image.url}
                                        width={18}
                                        height={18}
                                        alt=""
                                    />
                                    <Typography variant="body-m">{item.text}</Typography>
                                </div>
                            ))}

                        </div>
                    ) : null
                }
                {
                    data.section_depots?.tilte ? (
                        <div className="w-full lg:w-[28%] xl:w-[28%]">
                            <Typography variant="body-xl" className="mb-3.5">{data.section_depots.tilte}</Typography>
                            <Typography variant="body-m" className="mb-2.5">{data.section_depots.description}</Typography>
                            <LineButton title={data.section_depots.cta_title} href={data.section_depots.cta_link} />
                        </div>
                    ) : null
                }
                {
                    data.section_faq.tilte ? (
                        <div className="w-full lg:w-[28%] xl:w-[28%]">
                            <Typography variant="body-xl" className="mb-3.5">{data.section_faq.tilte}</Typography>
                            <Typography variant="body-m" className="mb-2.5">{data.section_faq.description}</Typography>
                            <LineButton title={data.section_faq.cta_title} href={data.section_faq.cta_link} />
                        </div>
                    ) : null
                }

            </div>
        </>
    );
}

export default ContactData;