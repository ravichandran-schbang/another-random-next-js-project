import type { WorkWithUsData } from "@/types/carrers/WorksWithUs.type";
import Typography from "../typography";
import Image from "next/image";

interface WhyWorksWithUsProps {
    data: WorkWithUsData;
}

const WorksWithUs: React.FC<WhyWorksWithUsProps> = ({ data }) => {
    return (
        <>
            <div className="w-full">
                {/* Section Header */}
                <div className="section_title_wrapper md:mb-14">
                    <Typography variant="h2-s">{data.title}</Typography>
                    <Typography variant="h2-m" className="md:w-[40%]">{data.sub_title}</Typography>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 ">
                    {
                        data.section_cards.length > 0 && data.section_cards.map((item, index) => (
                            <div className="main_container " key={index}>
                                <div className="icon mb-5">
                                    <Image
                                        src={item.logo.url}
                                        alt=''
                                        width={60}
                                        height={60}
                                    />
                                </div>
                                <div className="content">
                                    <Typography className="mb-2" variant="body-l-bold">{item.title}</Typography>
                                    <Typography variant="body-m" className="lg:w-[90%]">{item.description}</Typography>
                                </div>
                            </div>
                        ))
                    }

                </div>
            </div>
        </>
    )
}

export default WorksWithUs;
