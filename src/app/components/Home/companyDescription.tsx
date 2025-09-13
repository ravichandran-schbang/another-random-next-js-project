import React from 'react';
import Typography from '@/app/components/typography';

const CompanyDescription = () => {
    return (
        <div className="flex flex-col items-start justify-center">
            <div className="w-full text-left">
                <Typography
                    variant="h1"
                    className="text-[var(--color-foreground)] mb-8"
                    dangerouslySetInnerHTML={{
                        __html: `<i class="text-[var(--color-violet-40)]">Since 1976</i>, Dhamecha has grown alongside <i class="text-[var(--color-violet-40)]">every retailer</i> it serves. We’re <i class="text-[var(--color-violet-40)]">family-run</i>, growing and always <i class="text-[var(--color-violet-40)]">committed to you</i>.`
                    }}
                />

                <button className="relative inline-flex items-center justify-center gap-2.5 px-6 py-3 border-2 border-[var(--color-violet-40)] text-[var(--color-violet-40)] w-[15%] rounded-full font-medium text-sm uppercase tracking-wider overflow-hidden z-[1] transition-all duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:text-white hover:[var(--color-violet-40)] group">
                    <span className="dot-animation "></span>
                    WHO WE ARE
                </button>
            </div>
        </div>
    );
};

export default CompanyDescription;