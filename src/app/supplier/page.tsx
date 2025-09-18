import React from 'react'
import { FadeInReveal } from '../components/ScrollReveal'
import BrandsWinning from '../components/Supplier/BrandsWinning'
import SupplierBenefits from '../components/Supplier/SupplierBenefits'

const page = () => {
    return (
        <div className='min-h-screen overflow-hidden'>

            {/* Infinite Carousel  */}
            <FadeInReveal>
                <BrandsWinning />
            </FadeInReveal>

            {/* Supplier Benefits  */}
            <FadeInReveal>
                <SupplierBenefits />
            </FadeInReveal>
        </div>
    )
}

export default page