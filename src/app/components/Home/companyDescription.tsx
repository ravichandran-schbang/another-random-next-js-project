
import Typography from '@/app/components/typography';
import { SplitTextReveal, FadeInReveal } from '../ScrollReveal';
import Button from "../ui/buttonAnimation";

interface companyDescription {
    id: number;
    title: string | null;
    section_cta: {
        id: number;
        title: string;
        link: string | null;
    }
}

interface companyDescriptionProps {
    data: companyDescription;
}

const CompanyDescription: React.FC<companyDescriptionProps> = ({ data }) => {
    return (
        <>
            {
                data.title ? (
                    <FadeInReveal>
                        <div className="flex flex-col items-start justify-center">
                            <div className="w-full text-left lg:w-[100%] xl:[80%] 2xl:w-[75%] ">
                                <SplitTextReveal splitType="words" stagger={0.05}>
                                    <Typography
                                        variant="h2-l"
                                        className="text-[var(--color-foreground)] mb-8"
                                        dangerouslySetInnerHTML={{ __html: data.title || '' }}

                                    />
                                </SplitTextReveal>
                                <FadeInReveal delay={0.3}>
                                    <Button href={data.section_cta.link}
                                        title={data.section_cta.title}
                                        darkBtn={false}
                                        className=''></Button>
                                </FadeInReveal>
                            </div>
                        </div>
                    </FadeInReveal>
                ) : null
            }

        </>

    );
};

export default CompanyDescription;