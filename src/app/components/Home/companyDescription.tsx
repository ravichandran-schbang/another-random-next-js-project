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

                <button className="inline-flex items-center px-6 py-3 border border-purple-300 text-purple-600 rounded-full hover:bg-purple-50 transition-colors duration-200 font-medium text-sm uppercase tracking-wider">
                    WHO WE ARE
                </button>
            </div>
        </div>
    );
};

export default CompanyDescription;