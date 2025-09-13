'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Typography from '@/app/components/typography';
import { ChevronDown } from 'lucide-react';
import { FadeInReveal } from "@/app/components/ScrollReveal";

const navigation = {
    retailerZone: [
        { name: 'Retailer Benefits', href: '#' },
        { name: 'Planogram', href: '#' },
        { name: 'DMART Retail Club', href: '#' },
        { name: 'Become A Retailer', href: '#' },
        { name: 'FAQs', href: '#' },
    ],
    supplierZone: [
        { name: 'Supplier Benefits', href: '#' },
        { name: 'In-depot Retailer Activation', href: '#' },
        { name: 'Trade Corner', href: '#' },
        { name: 'Promotional Opportunities', href: '#' },
        { name: 'Become a Supplier', href: '#' },
        { name: 'FAQs', href: '#' },
    ],
    products: [
        { name: 'Beverages', href: '#' },
        { name: 'Confectionery', href: '#' },
        { name: 'Household', href: '#' },
        { name: 'Snacks', href: '#' },
        { name: 'Chilled & Frozen', href: '#' },
        { name: 'Health & Beauty', href: '#' },
        { name: 'Broucher Download', href: '#' },
    ],
    aboutUs: [
        { name: 'Our Story & Legacy', href: '#' },
        { name: 'Our Values', href: '#' },
        { name: 'What Makes Us Different', href: '#' },
        { name: 'Leadership Team', href: '#' },
        { name: 'CSR Activities', href: '#' },
    ],
    careers: [
        { name: 'Life At Dhamecha', href: '#' },
        { name: 'Culture & Legacy', href: '#' },
        { name: 'Job Openings', href: '#' },
    ],
    legals: [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms & Condition', href: '#' },
        { name: 'Modern Slavery Act', href: '#' },
    ],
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
        <div className="border-b border-[var(--color-violet-40)] md:border-0">
            <button
                className="flex justify-between items-center w-full py-4 md:py-0 md:cursor-default"
                onClick={onClick}
            >
                <Typography variant="h2-s" className="text-[var(--color-violet-5)] uppercase tracking-wider">
                    {title}
                </Typography>
                <ChevronDown
                    className={`w-5 h-5 text-[var(--color-violet-5)] transition-transform md:hidden ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>
            <div className={`overflow-hidden transition-all duration-300 md:block ${isOpen ? 'max-h-96 pb-4' : 'max-h-0 md:max-h-none'}`}>
                {children}
            </div>
        </div>
    );
};

type SectionKey = 'retailer' | 'supplier' | 'products' | 'about' | 'careers' | 'legals';

export default function Footer() {
    const [email, setEmail] = useState('');
    const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
        retailer: false,
        supplier: false,
        products: false,
        about: false,
        careers: false,
        legals: false
    });

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Subscribe:', email);
    };

    const toggleSection = (section: SectionKey) => {
        setOpenSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    return (
        <footer className="bg-gradient-to-r from-[#351646] via-[#5a367a] to-[#743795]">
            <FadeInReveal>
                <div className="w-full px-5 md:px-10 pt-12 pb-[25px]">
                    <div className="grid grid-cols-1 lg:gap-5 lg:grid-cols-12">
                        {/* Company Info Column */}
                        <div className="lg:col-span-3 md:pr-[2rem] mb-8 lg:mb-0">
                            <img
                                alt="Dhamecha"
                                src="/dhamecha-footer-logo.svg"
                                width={200}
                                height={48}
                                className="h-12 mb-4"
                            />
                            <div className="text-white/70 space-y-2 mb-[30px]">
                                <Typography variant="body-s" className="text-white/70 mb-[0px]">
                                    Dhamecha Group, Wembley Stadium Industrial
                                </Typography>
                                <Typography variant="body-s" className="text-white/70 mb-[15px]">
                                    Estate, First Way, Wembley, HA9 0TU
                                </Typography>
                                <div className="flex items-center gap-2 mb-[15px]">
                                    <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <Typography variant="body-s" className="text-white/70">
                                        (020) 8903 8181 / (020) 8902 4420
                                    </Typography>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-4 h-4 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <Typography variant="body-s" className="text-white/70">
                                        info@dhamecha.com
                                    </Typography>
                                </div>
                            </div>

                            {/* Subscribe Section - Visible on all screen sizes */}
                            <div className="mb-8 md:mb-0">
                                <Typography variant="h2-s" className="text-violet-20 mb-[15px] uppercase tracking-wider">
                                    Subscribe
                                </Typography>
                                <Typography variant="body-s" className="text-white/70 mb-[15px]">
                                    Subscribe to receive our special offers and promotions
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
                            </div>
                        </div>

                        {/* Navigation Columns - Accordion on Mobile, Grid on Desktop */}
                        <div className="lg:col-span-9 lg:pl-[10rem]">
                            {/* Mobile Accordion View */}
                            <div className="md:hidden">
                                {/* Retailer Zone Accordion */}
                                <AccordionSection
                                    title="Retailer Zone"
                                    isOpen={openSections.retailer}
                                    onClick={() => toggleSection('retailer')}
                                >
                                    <ul className="space-y-3 pl-0">
                                        {navigation.retailerZone.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-[var(--color-violet-5)] hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionSection>

                                {/* Supplier Zone Accordion */}
                                <AccordionSection
                                    title="Supplier Zone"
                                    isOpen={openSections.supplier}
                                    onClick={() => toggleSection('supplier')}
                                >
                                    <ul className="space-y-3 pl-0">
                                        {navigation.supplierZone.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-[var(--color-violet-5)] hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionSection>

                                {/* Products Accordion */}
                                <AccordionSection
                                    title="Products"
                                    isOpen={openSections.products}
                                    onClick={() => toggleSection('products')}
                                >
                                    <ul className="space-y-3 pl-0">
                                        {navigation.products.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-[var(--color-violet-5)] hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionSection>

                                {/* About Us Accordion */}
                                <AccordionSection
                                    title="About Us"
                                    isOpen={openSections.about}
                                    onClick={() => toggleSection('about')}
                                >
                                    <ul className="space-y-3 pl-0">
                                        {navigation.aboutUs.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-[var(--color-violet-5)] hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionSection>

                                {/* Careers Accordion */}
                                <AccordionSection
                                    title="Careers"
                                    isOpen={openSections.careers}
                                    onClick={() => toggleSection('careers')}
                                >
                                    <ul className="space-y-3 pl-0">
                                        {navigation.careers.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-[var(--color-violet-5)] hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionSection>

                                <AccordionSection
                                    title="Legals"
                                    isOpen={openSections.legals}
                                    onClick={() => toggleSection('legals')}
                                >
                                    <ul className="space-y-3 pl-0">
                                        {navigation.legals.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-[var(--color-violet-5)] hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </AccordionSection>

                                <div className='w-full py-4 md:py-0 md:cursor-default'>
                                    <Typography variant='h2-s' className='text-[var(--color-violet-5)]'>Sitemap</Typography>
                                </div>
                            </div>

                            {/* Desktop Grid View */}
                            <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-5 gap-6">
                                {/* Retailer Zone */}
                                <div>
                                    <Typography variant="body-m" className="text-white mb-4 uppercase tracking-wider">
                                        Retailer Zone
                                    </Typography>
                                    <ul className="space-y-2">
                                        {navigation.retailerZone.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-white/80 hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Supplier Zone */}
                                <div>
                                    <Typography variant="body-m" className="text-white mb-4 uppercase tracking-wider">
                                        Supplier Zone
                                    </Typography>
                                    <ul className="space-y-2">
                                        {navigation.supplierZone.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-white/80 hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Products */}
                                <div>
                                    <Typography variant="body-m" className="text-white mb-4 uppercase tracking-wider">
                                        Products
                                    </Typography>
                                    <ul className="space-y-2">
                                        {navigation.products.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-white/80 hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* About Us */}
                                <div>
                                    <Typography variant="body-m" className="text-white mb-4 uppercase tracking-wider">
                                        About Us
                                    </Typography>
                                    <ul className="space-y-2">
                                        {navigation.aboutUs.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-white/80 hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Careers */}
                                <div>
                                    <Typography variant="body-m" className="text-white mb-4 uppercase tracking-wider">
                                        Careers
                                    </Typography>
                                    <ul className="space-y-2">
                                        {navigation.careers.map((item) => (
                                            <li key={item.name}>
                                                <Link href={item.href}>
                                                    <Typography variant="body-s" className="text-white/80 hover:text-white transition-colors">
                                                        {item.name}
                                                    </Typography>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="md:mt-12 pt-5 border-t border-[var(--color-violet-40)]">
                        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                            <div className='md:hidden'>
                                <Typography variant='h2-s' className='text-uppercase text-[var(--color-violet-5)]'>Follow Us On</Typography>
                            </div>
                            {/* Social Icons */}
                            <div className="flex gap-3">
                                <a href="#" className="text-white/80 hover:text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                                        <path d="M7.80662 13.0802C7.8034 12.2435 7.80009 11.4068 7.79688 10.5702C7.79657 10.4761 7.87626 10.3996 7.97512 10.3989L10.0244 10.3845C10.1186 10.3838 10.1976 10.3143 10.2031 10.2249C10.3155 8.39937 9.81936 6.32971 12.0296 5.20616C13.312 4.55434 14.6489 4.7637 16.0152 4.96557C16.1052 4.97887 16.1706 5.05395 16.1672 5.14055C16.1394 5.86587 16.1115 6.59119 16.0835 7.31651C16.0797 7.4174 15.9851 7.49365 15.8799 7.47946C15.1205 7.3772 13.8128 7.28951 13.452 7.88547C13.36 8.03739 13.361 8.18192 13.3475 8.7701C13.3336 9.37522 13.3175 9.87325 13.3053 10.2182C13.3019 10.3146 13.3832 10.3941 13.4848 10.3941H15.8933C15.9935 10.3941 16.0743 10.4721 16.0728 10.5673C16.0608 11.3621 16.0488 12.1569 16.0368 12.9517C16.0354 13.0425 15.9595 13.1164 15.864 13.1199C15.1039 13.1471 14.3437 13.1744 13.5836 13.2018C13.4871 13.2053 13.4108 13.2807 13.4108 13.3725V19.5219C13.4108 19.6162 13.3304 19.6927 13.2312 19.6927H10.4476C10.3484 19.6927 10.268 19.6162 10.268 19.5219V13.4212C10.268 13.327 10.1876 13.2505 10.0884 13.2505H7.9861C7.88735 13.2503 7.80703 13.1742 7.80662 13.0802Z" fill="#E3D8FF" />
                                    </svg>
                                </a>
                                <a href="#" className="text-white/80 hover:text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                                        <path d="M9.625 9.16267C10.6529 9.15307 11.6807 9.14358 12.7086 9.13398C12.7118 9.4965 12.7149 9.85904 12.7179 10.2216C13.0394 9.93716 13.5771 9.53071 14.3352 9.24559C14.5667 9.15859 15.016 9.00871 15.5667 8.94871C15.6952 8.93467 18.3014 8.65639 19.4775 10.2643C19.8302 10.7464 20.0559 11.3386 20.1098 12.0192C20.3217 14.6896 20.1597 17.3899 20.1597 20.1933C19.1655 20.1933 18.0853 20.1933 16.7819 20.1933C16.7819 19.0287 16.7855 17.8462 16.7808 16.6637C16.7771 15.701 16.8316 14.7313 16.7352 13.7774C16.635 12.7857 16.1564 12.0149 15.002 12.0338C13.9432 12.0511 13.2337 12.5852 13.157 13.6671C13.0552 15.1042 13.0541 16.5488 13.0224 17.9904C13.0068 18.7009 13.0198 19.412 13.0198 20.2105C11.8382 20.2105 10.798 20.2105 9.625 20.2105C9.625 16.6064 9.625 12.9811 9.625 9.16267Z" fill="#E3D8FF" />
                                        <path d="M4 9.25C5.116 9.25 6.19696 9.25 7.37368 9.25C7.37368 12.8948 7.37368 16.4843 7.37368 20.1887C6.28528 20.1887 5.20564 20.1887 4 20.1887C4 16.5952 4 12.9711 4 9.25Z" fill="#E3D8FF" />
                                        <path d="M5.68458 8.21684C6.77029 8.21684 7.65043 7.33671 7.65043 6.25101C7.65043 5.1653 6.77029 4.28516 5.68458 4.28516C4.59888 4.28516 3.71875 5.1653 3.71875 6.25101C3.71875 7.33671 4.59888 8.21684 5.68458 8.21684Z" fill="#E3D8FF" />
                                    </svg>
                                </a>
                            </div>
                            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-[32px]">
                                <div className="hidden lg:flex flex-wrap justify-center md:justify-start gap-4 md:gap-[32px] text-white/80">
                                    <Link href="#" className="hover:text-white transition-colors">
                                        <Typography variant="body-s">Sitemap</Typography>
                                    </Link>
                                    <Link href="#" className="hover:text-white transition-colors">
                                        <Typography variant="body-s">Privacy Policy</Typography>
                                    </Link>
                                    <Link href="#" className="hover:text-white transition-colors">
                                        <Typography variant="body-s">Terms & Conditions</Typography>
                                    </Link>
                                    <Link href="#" className="hover:text-white transition-colors">
                                        <Typography variant="body-s">Modern Slavery Act</Typography>
                                    </Link>
                                </div>
                                <Typography variant="body-s" className="text-white/80 md:text-center text-left">
                                    Copyright©2025 Dhamecha Group. All rights reserved.
                                </Typography>
                            </div>
                        </div>
                    </div>
                </div>
            </FadeInReveal>
        </footer>
    );
}