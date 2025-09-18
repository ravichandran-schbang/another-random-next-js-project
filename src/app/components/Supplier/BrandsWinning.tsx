import React from 'react'
import { FadeInReveal, SplitTextReveal } from '../ScrollReveal'
import Typography from '../typography'
import InfiniteCarousel from '../InfiniteCarousel'

const logoData = [
    "/images/supplier/logo1.png",
    "/images/supplier/logo2.png",
    "/images/supplier/logo3.png",
    "/images/supplier/logo4.png",
    "/images/supplier/logo1.png",
    "/images/supplier/logo2.png",
    "/images/supplier/logo3.png",
    "/images/supplier/logo4.png"
]

const BrandsWinning = () => {
    return (
        <>
            <section className='!py-[60px]'>

                <SplitTextReveal splitType="words" stagger={0.05}>
                    <Typography variant='h2-s' className='w-full text-center'>WHY DHAMECHA</Typography>
                </SplitTextReveal>

                <div className='relative w-full h-auto'>
                    <div className='w-[60px] h-80 left-0 top-[60px] absolute origin-top-left -rotate-90 bg-gradient-to-b from-white to-white/0 z-10'></div>
                    <InfiniteCarousel data={logoData} className="mt-6" />
                    <div className='w-[60px] h-80 left-full top-0 absolute origin-top-left bg-gradient-to-b from-white to-white/0 rotate-90 z-10'></div>
                </div>

            </section>
        </>
    )
}

export default BrandsWinning