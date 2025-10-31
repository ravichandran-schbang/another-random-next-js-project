import React from 'react'
import { FadeInGroup, FadeInReveal, SplitTextReveal, WordReveal } from '../ScrollReveal'
import Typography from '../typography'
import Button from '../ui/buttonAnimation'

interface SupplierData {
    id: number;
    title: string;
    sub_title: string;
    section_cta: {
        title: string;
        link: string;
    }
    section_pointers: Array<{
        id: number;
        title: string;
        description: string;
    }>
}

interface SupplierProps {
    data: SupplierData;
}

const SupplierBenefits: React.FC<SupplierProps> = ({ data }) => {
    if (!data) {
        return null;
    }


    return (
        <FadeInReveal>
            <section className='custom-container !py-[60px] mx-auto'>
                <div className='w-full h-auto flex justify-between items-end'>

                    <div className='max-w-[650px] w-full h-auto'>
                        <SplitTextReveal splitType="words" stagger={0.05}>
                            <Typography variant='h2-s' className='uppercase text-[var(--color-grey-60)]'>{data?.title}</Typography>
                        </SplitTextReveal>
                        <WordReveal stagger={0.1} duration={0.6}>
                            <Typography variant='h2-m' className='tracking-[-0.24px] md:tracking-[-0.4px]'>
                                {data?.sub_title}
                            </Typography>
                        </WordReveal>
                    </div>

                    <div className='hidden md:flex'>
                        <Button
                            title={data?.section_cta?.title}
                            href={data?.section_cta?.link}
                            target={'_blank'}
                        />
                    </div>

                </div>


                <div className='benfitsList w-full h-auto mt-0 md:mt-20'>
                    {data?.section_pointers?.length > 0 && data.section_pointers.map((benefit, index) => (

                        <FadeInGroup
                            key={benefit.id}
                            stagger={0.2}
                        >
                            <div
                                className={`w-full h-auto flex flex-col gap-2 md:gap-0 md:flex-row justify-between items-center ${benefit?.id !== data?.section_pointers?.length ? "pb-8 border-b border-[#E3D8FF]" : ""} ${benefit?.id !== 1 ? "pt-8" : ""} ${index == 2 ? 'border-none' : ''}`}
                                data-scroll
                            >

                                <div className='w-full h-auto flex gap-1 md:gap-12 justify-start items-center text-[var(--violet-40)] md:text-[var(----color-foreground)]'>
                                    <div className='hidden md:flex md:gap-12 justify-start items-center'>
                                        <Typography variant='h2-s'>{`0${index + 1}`}</Typography>
                                        <Typography variant='h3'>{benefit?.title}</Typography>
                                    </div>
                                    <div className='md:hidden flex gap-1.5'>
                                        <Typography variant='body-xl'>{`0${index + 1}`}</Typography>
                                        <Typography variant='body-xl'>{benefit?.title}</Typography>
                                    </div>


                                </div>

                                <Typography variant='body-s' className='max-w-[620px] w-full h-auto text-grey-40'>{benefit?.description}</Typography>
                            </div>
                        </FadeInGroup>
                    ))}

                    <div className='mt-5 md:hidden'>
                        <Button
                            title={data?.section_cta?.title}
                            href={data?.section_cta?.link}
                            target={'_blank'}
                        />
                    </div>
                </div>
            </section>
        </FadeInReveal>
    )
}

export default SupplierBenefits