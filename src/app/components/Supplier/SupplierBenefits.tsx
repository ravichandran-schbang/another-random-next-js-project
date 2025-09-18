import React from 'react'
import { FadeInGroup, SplitTextReveal, WordReveal } from '../ScrollReveal'
import Typography from '../typography'
import Button from '../ui/buttonAnimation'

const supplierData = {
    header: {
        "label": "SUPPLIER BENEFITS",
        "title": "Put A Spotlight On Your Brand And Connect To More Retailers",
        "cta": {
            "text": "PARTNER WITH US",
            "link": "/partner"
        }
    },
    benefits: [
        {
            "id": "01",
            "title": "Reach across the nation",
            "description": "Every campaign with Dhamecha puts your products in front of thousands of retailers across our depots. Furthermore, our digital displays ensure visibility where business happens and build lasting connections with the people who stock your brands."
        },
        {
            "id": "02",
            "title": "Series of regular promotions",
            "description": "Our weekly promotions, supplier weeks, rolling \"Everyday Low Prices\", three-week deep-cut offers and much more, give your brand consistent exposure. You benefit from structured promotions that keep your brand front and centre all year round."
        },
        {
            "id": "03",
            "title": "Dhamecha Trade Weeks",
            "description": "Our depots come alive during our Trade Weeks, giving you a platform to showcase new launches, drive sales for existing products and open up grassroots conversations where you can gather feedback from retailers on products and wider marketing campaigns."
        }
    ]
}

const SupplierBenefits = () => {
    return (
        <section className='custom-container !py-[60px] mx-auto'>

            <div className='w-full h-auto flex justify-between items-end'>

                <div className='max-w-[650px] w-full h-auto'>
                    <SplitTextReveal splitType="words" stagger={0.05}>
                        <Typography variant='h2-s' className='uppercase'>supplier benefits</Typography>
                    </SplitTextReveal>
                    <WordReveal stagger={0.1} duration={0.6}>
                        <Typography variant='h2-m' className='tracking-[-0.24px] md:tracking-[-0.4px]'>
                            Put a Spotlight on Your Brand and Connect to More Retailers
                        </Typography>
                    </WordReveal>
                </div>

                <Button
                    title={supplierData?.header?.cta?.text}
                    href={supplierData?.header?.cta?.link}
                    target={'_blank'}
                />

            </div>


            <div className='benfitsList w-full h-auto mt-20'>
                {supplierData?.benefits && supplierData?.benefits.map((benefit) => (

                    <FadeInGroup
                        key={benefit.id}
                        stagger={0.2}
                    >
                        <div
                            className={`w-full h-auto flex justify-between items-center ${parseInt(benefit?.id) !== supplierData?.benefits?.length ? "pb-8 border-b border-[#E3D8FF]" : ""} ${parseInt(benefit?.id) !== 1 ? "pt-8" : ""}`}
                        >
                            {/* Index + Title  */}
                            <div className='w-full h-auto flex gap-12 justify-start items-center'>
                                <Typography variant='body-s'>{benefit?.id}</Typography>
                                <Typography variant='h3'>{benefit?.title}</Typography>
                            </div>

                            {/* Description  */}
                            <Typography variant='body-s' className='max-w-[620px] w-full h-auto text-grey-40'>{benefit?.description}</Typography>
                        </div>
                    </FadeInGroup>
                ))}



            </div>
        </section>
    )
}

export default SupplierBenefits