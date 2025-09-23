
import Typography from '@/app/components/typography';
import { SplitTextReveal, FadeInReveal } from '../ScrollReveal';
import Button from "../ui/buttonAnimation";


const CompanyDescription = () => {
    return (
        <div className="flex flex-col items-start justify-center">
            <div className="w-full text-left">
                <SplitTextReveal splitType="words" stagger={0.05}>
                    <Typography
                        variant="h2-l"
                        className="text-[var(--color-foreground)] mb-8"
                        dangerouslySetInnerHTML={{
                            __html: ``
                        }}
                    />
                </SplitTextReveal>
                <FadeInReveal delay={0.3}>
                    <Button title="Who We are" darkBtn={false}></Button>
                </FadeInReveal>
            </div>
        </div>
    );
};

export default CompanyDescription;