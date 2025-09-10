'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Typography from '@/app/components/typography';
import { Facebook, Linkedin } from 'lucide-react';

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
}

export default function Footer() {
    const [email, setEmail] = useState('');

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle subscription logic here
        console.log('Subscribe:', email);
    };

    return (
        <footer className="bg-gradient-to-r from-[#351646] via-[#5a367a] to-[#743795]">
            <div className="w-full px-5 md:px-10 py-12 ">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 ">
                    {/* Company Info Column */}
                    <div className="lg:col-span-3">
                        <Image
                            alt="Dhamecha"
                            src="/dhamecha-footer-logo.svg"
                            width={200}
                            height={48}
                            className="h-12 mb-4"
                        />
                        <div className="text-white/90 space-y-2 mb-6">
                            <Typography variant="body-s" className="text-white/90">
                                Dhamecha Group, Wembley Stadium Industrial
                            </Typography>
                            <Typography variant="body-s" className="text-white/90">
                                Estate, First Way, Wembley, HA9 0TU
                            </Typography>
                            <div className="flex items-center gap-2 mt-3">
                                <svg className="w-4 h-4 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                <Typography variant="body-s" className="text-white/90">
                                    (020) 8903 8181 / (020) 8902 4420
                                </Typography>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <Typography variant="body-s" className="text-white/90">
                                    info@dhamecha.com
                                </Typography>
                            </div>
                        </div>

                        {/* Subscribe Section */}
                        <div className="mt-6">
                            <Typography variant="body-m" className="text-white mb-3 uppercase tracking-wider">
                                Subscribe
                            </Typography>
                            <Typography variant="body-s" className="text-white/80 mb-3">
                                Subscribe to receive our special offers and promotions
                            </Typography>
                            <form onSubmit={handleSubscribe} className="flex">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email address"
                                    className="flex-1 px-3 py-2 bg-white/10 border border-white/20 text-white placeholder-white/50 rounded-l focus:outline-none focus:bg-white/20"
                                />
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-white/20 border border-white/20 border-l-0 rounded-r hover:bg-white/30 transition-colors"
                                >
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                            </form>
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-3 mt-6">
                            <a href="#" className="text-white/80 hover:text-white">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-white/80 hover:text-white">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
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

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-white/20">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-white/80">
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
                        <Typography variant="body-s" className="text-white/80">
                            Copyright©2025 Dhamecha Group. All rights reserved.
                        </Typography>
                    </div>
                </div>
            </div>
        </footer>
    );
}