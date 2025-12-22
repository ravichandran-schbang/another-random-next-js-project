'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Typography from '@/app/components/typography';
import { Plus, Minus } from 'lucide-react';
import Image from 'next/image';
import { DataProps } from "@/types/headerFooter.type";

interface FooterProps {
    footerData: DataProps['footer'];
}

// Accordion component for mobile
interface AccordionSectionProps {
    title: string;
    children: React.ReactNode;
    isOpen: boolean;
    onClick: () => void;
}

const AccordionSection = ({ title, children, isOpen, onClick }: AccordionSectionProps) => {
    return (
        <div className="">
            <button
                className="flex justify-between items-center w-full py-4 lg:py-0 lg:cursor-default"
                onClick={onClick}
            >
                <Typography variant="h2-s" className="text-[var(--color-violet-5)] uppercase tracking-wider">
                    {title}
                </Typography>
                <div className="lg:hidden relative w-5 h-5 flex items-center justify-center">
                    <Plus
                        className={`w-5 h-5 text-[var(--color-violet-5)] absolute transition-all duration-300 ease-in-out ${isOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                            }`}
                    />
                    <Minus
                        className={`w-5 h-5 text-[var(--color-violet-5)] absolute transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
                            }`}
                    />
                </div>
            </button>
            <div
                className={`grid transition-all duration-300 ease-in-out lg:block ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 lg:opacity-100'
                    }`}
            >
                <div className="overflow-hidden">
                    <div className={`pb-4 ${isOpen ? 'pt-0' : ''}`}>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function Footer({ footerData }: FooterProps) {
    // const [email, setEmail] = useState('');
    const [openSection, setOpenSection] = useState<string | number | null>(null);

    // const handleSubscribe = (e: React.FormEvent) => {
    //     e.preventDefault();
    //     // console.log('Subscribe:', email);
    // };

    const toggleSection = (index: string | number) => {
        setOpenSection(prev => prev === index ? null : index);
    };

    return (
        <footer className="" style={{ background: 'linear-gradient(299deg, #351646 -5.65%, #743795 103.85%)' }}>

            <div className="w-full px-5 lg:px-10 pt-12 pb-[25px]">
                <div className="grid grid-cols-1 lg:gap-6 xl:gap-10 lg:grid-cols-12">
                    {/* Company Info Column */}
                    <div className="lg:col-span-3 lg:pr-[1rem] mb-0 lg:mb-0">
                        <Image
                            alt="Dhamecha"
                            src={footerData?.footer_logo_section?.footer_logo?.url ? footerData.footer_logo_section.footer_logo.url : "/dhamecha-footer-logo.svg"}
                            width={200}
                            height={48}
                            className="h-[70px] w-[95%] mb-4"
                        />
                        <div className="text-white/70 space-y-2 mb-[30px]">
                            <Typography variant="body-s" className="text-white/70 mb-[15px]">
                                {footerData?.footer_logo_section?.text ? footerData.footer_logo_section.text : "Dhamecha House, 1st Floor, Unit 2, Elms Business"}
                            </Typography>
                            {/* <Typography variant="body-s" className="text-white/70 mb-[15px]">
                                Estate, First Way, Wembley, HA9 0TU
                            </Typography> */}
                            {
                                footerData?.footer_logo_section?.contact_us?.map((item, index) => (
                                    <div className="flex items-center gap-2 mb-[15px]" key={index}>
                                        <Image
                                            width={16}
                                            height={16}
                                            src={item?.image?.url || ''}
                                            alt=''
                                            className="w-4 h-4 text-white/70"
                                        />

                                        <Typography variant="body-s" className="text-white/70">
                                            {item.text}
                                        </Typography>
                                    </div>
                                ))
                            }

                            {/* <div className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <Typography variant="body-s" className="text-white/70">
                                    info@dhamecha.com
                                </Typography>
                            </div> */}
                        </div>

                        {/* Subscribe Section - Visible on all screen sizes */}
                        {/* <div className="mb-8 md:mb-0 hidden md:block">
                            <Typography variant="h2-s" className="text-violet-20 mb-[15px] uppercase tracking-wider">
                                {footerData?.subscribe_form?.title || "Subscribe"}
                            </Typography>
                            <Typography variant="body-s" className="text-white/70 mb-[15px]">
                                {footerData?.subscribe_form?.description || "Subscribe to receive our special offers and promotions"}
                            </Typography>
                            <form onSubmit={handleSubscribe} className="flex">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email address"
                                    className="flex-1 px-3 py-2 bg-white border border-white text-grey-20 placeholder-grey-20 rounded-l-[8px] focus:outline-none focus:bg-white font-inter leading-[170%] font-normal text--text-body-s-size tracking-[0%]"
                                />
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-white border border-white border-l-0 rounded-r-[8px] hover:bg-white transition-colors"
                                >
                                    <svg className="w-5 h-5 text-violet-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                            </form>
                        </div> */}
                    </div>

                    {/* Navigation Columns - Accordion on Mobile, Grid on Desktop */}
                    <div className="lg:col-span-9 lg:pl-[3rem] border-t border-[var(--color-violet-40)] lg:border-none pt-5 pb-5 lg:pb-0">
                        {/* Mobile Accordion View */}
                        <div className="lg:hidden">
                            {footerData?.footer_menus?.map((menu, index) => (
                                <AccordionSection
                                    key={index}
                                    title={menu.title || ''}
                                    isOpen={openSection === index}
                                    onClick={() => toggleSection(index)}
                                >
                                    <ul className="space-y-3 pl-0">
                                        {menu.sub_menus?.map((item, subIndex) => (
                                            <li key={subIndex}>
                                                <Link href={item.link || '#'}>
                                                    <Typography variant="body-s" className="text-[var(--color-violet-5)] hover:text-white transition-colors">
                                                        {item.title}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionSection>
                            ))}

                            {/* Hygiene Menus Accordion */}
                            {footerData?.hygiene_menus && footerData.hygiene_menus.length > 0 && (
                                <AccordionSection
                                    title="Legals"
                                    isOpen={openSection === 'legals'}
                                    onClick={() => toggleSection('legals')}
                                >
                                    <ul className="space-y-3 pl-0">
                                        {footerData.hygiene_menus.map((item, index) => (
                                            <li key={index}>
                                                <Link href={item.link || '#'}>
                                                    <Typography variant="body-s" className="text-[var(--color-violet-5)] hover:text-white transition-colors">
                                                        {item.title}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionSection>
                            )}

                        </div>

                        {/* Desktop Grid View */}
                        <div className="hidden lg:grid lg:grid-cols-3 xl:grid-cols-6 gap-5">
                            {footerData?.footer_menus?.map((menu, index) => (
                                <div key={index}>
                                    <Typography variant="section-tag" className="text-[var(--color-violet-20)]  uppercase tracking-wider">
                                        {menu.title}
                                    </Typography>
                                    <ul className="space-y-2 mt-4">
                                        {menu.sub_menus?.map((item, subIndex) => (
                                            <li key={subIndex}>
                                                <Link href={item.link || '#'}>
                                                    <Typography variant="body-s" className="text-white/80 hover:text-white transition-colors">
                                                        {item.title}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Subscribe Section - Visible on all screen sizes */}
                {/* <div className="my-8 md:mb-0  md:hidden">
                    <Typography variant="h2-s" className="text-violet-20 mb-[15px] uppercase tracking-wider">
                        {footerData?.subscribe_form?.title || "Subscribe"}
                    </Typography>
                    <Typography variant="body-s" className="text-white/70 mb-[15px]">
                        {footerData?.subscribe_form?.description || "Subscribe to receive our special offers and promotions"}
                    </Typography>
                    <form onSubmit={handleSubscribe} className="flex">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email address"
                            className="flex-1 px-3 py-2 bg-white border border-white text-grey-20 placeholder-grey-20 rounded-l-[8px] focus:outline-none focus:bg-white font-inter leading-[170%] font-normal text--text-body-s-size tracking-[0%]"
                        />
                        <button
                            type="submit"
                            className="px-4 py-2 bg-white border border-white border-l-0 rounded-r-[8px] hover:bg-white transition-colors"
                        >
                            <svg className="w-5 h-5 text-violet-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </form>
                </div> */}

                {/* Bottom Bar */}
                <div className="lg:mt-12 pt-5 border-t border-[#ffffff38]">
                    <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">
                        <div className='lg:hidden'>
                            <Typography variant='h2-s' className='text-uppercase text-[var(--color-violet-5)]'>Follow Us On</Typography>
                        </div>
                        {/* Social Icons */}
                        <div className="flex gap-3">
                            {
                                footerData?.footer_socials?.map((social, index) => (
                                    <Link href={social?.link || '#'} key={index}>
                                        <Image
                                            width={24}
                                            height={25}
                                            alt=''
                                            src={social?.icon?.url || '#'}
                                        />
                                    </Link>
                                ))
                            }
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-[32px]">
                            <div className="hidden lg:flex flex-wrap justify-center lg:justify-start gap-4 xl:gap-[32px] text-white/80">
                                {
                                    footerData?.hygiene_menus?.map((item, index) => (
                                        <Link href={item.link || '#'} key={index} className="hover:text-white transition-colors">
                                            <Typography variant="body-s">{item.title}</Typography>
                                        </Link>
                                    ))
                                }

                            </div>
                            <Typography
                                variant="body-s"
                                className="text-white/80 text-center "
                                dangerouslySetInnerHTML={{
                                    __html: footerData?.copy_rights || '© 2024 Dhamecha. All rights reserved.'
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>

        </footer>
    );
}