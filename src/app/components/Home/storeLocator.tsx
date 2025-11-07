'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Search } from 'lucide-react';
import Typography from '../typography';
import { WordReveal, SplitTextReveal, FadeInReveal } from '../ScrollReveal';


interface storeLocator {
    title: string;
    sub_title_one: string;
    description: string;
}

interface storeProps {
    data: storeLocator;
}

const StoreLocator: React.FC<storeProps> = ({ data }) => {
    const [searchValue, setSearchValue] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Search logic will be implemented later
        // console.log('Searching for:', searchValue);
    };

    return (
        <>
            <FadeInReveal>
                <div className="w-full">
                    <div className=" flex flex-col md:flex-row items-center gap-5 justify-between">
                        <div className="content-wrapper md:w-[40%]">
                            <SplitTextReveal splitType="words" stagger={0.05}>
                                <Typography variant='h2-s' className='mb-[10px] text-[var(--color-grey-60)]'>{data.title}</Typography>
                            </SplitTextReveal>
                            <WordReveal stagger={0.1} duration={0.6}>
                                <Typography variant='h2-m' className='mb-[20px]'>
                                    {data.sub_title_one}
                                </Typography>
                            </WordReveal>
                            <WordReveal stagger={0.02} duration={0.9} delay={0.2}>
                                <Typography variant='body-m' className='mb-[20px]'>
                                    {data.description}
                                </Typography>
                            </WordReveal>
                            <FadeInReveal delay={0.3}>
                                <div className='w-full relative' onSubmit={handleSearch} >
                                    <input
                                        type="text"
                                        placeholder="Search by postcode or area"
                                        value={searchValue}
                                        onChange={(e) => setSearchValue(e.target.value)}
                                        className="w-full px-4 md:px-5 py-3 md:py-3.5 pr-12 bg-[var(--color-grey-5)] border border-[var(--color-grey-10)] rounded-lg text-body-m text-gray-700 placeholder-[var(--color-grey-20)] focus:outline-none focus:border-gray-400 transition-colors"
                                    />
                                    <button
                                        type="submit"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 transition-colors"
                                        aria-label="Search"
                                    >
                                        <Search className="w-5 h-5" />
                                    </button>
                                </div>
                            </FadeInReveal>
                        </div>
                        <FadeInReveal>
                            <div className='map-wrapper'>
                                <Image
                                    src="/map.svg"
                                    alt="UK Map with Dhamecha Depot Locations"
                                    width={500}
                                    height={500}
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </FadeInReveal>
                    </div>
                </div>
            </FadeInReveal>
        </>

    );
};

export default StoreLocator;