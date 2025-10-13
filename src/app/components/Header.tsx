// components/layouts/Header.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Typography from '@/app/components/typography';
import Marquee from '@/app/components/ui/marquee';
import SearchInput from '@/app/components/search';
import Image from 'next/image';
import AnimateTextOnHover from "./ui/AnimateTextOnHover";
import { DataProps } from '@/types/headerFooter.type';

interface HeaderComponentProps {
  navbarData: DataProps['header'];
}

const Header = ({ navbarData }: HeaderComponentProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // const navigation = [
  //   { name: 'Retailer Zone', href: '/retailer' },
  //   { name: 'Supplier Zone', href: '/supplier' },
  //   { name: 'Products', href: '/products' },
  //   { name: 'About Us', href: '/about' },
  //   { name: 'Contact Us', href: '/contact' },
  // ];

  const isActive = (href: string) => {
    return pathname === href;
  };

  // const marqueeText = [
  //   { text: "Entry closes 30 minutes before store closing" },
  //   { text: "Mon-Fri 8.00 am – 8.00 pm | Saturday 9.00 am – 4.00 pm | Sunday 9.00 am – 3.00 pm" },
  // ]

  return (
    <>
      {/* Fixed Header Container */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white">
        {/* Top Banner with Marquee */}
        <Marquee text={navbarData.hearder_scroll_text} />

        {/* Main Header */}
        <header className="bg-background border-b border-grey-10">
          <div className="custom-container mx-auto">
            <div className="flex items-center justify-between h-16 lg:h-20 ">
              {/* Mobile/Tablet Menu Button - Visible on tablets and below */}
              <button
                className="lg:hidden relative w-10 h-10 flex items-center justify-center focus:outline-none z-50"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <div className="w-6 h-4.5 relative flex flex-col justify-between">
                  {/* Animated Hamburger Lines */}
                  <span
                    className={`block h-0.5 w-full bg-current transform transition-all duration-300 ease-in-out origin-center ${isMenuOpen
                      ? 'rotate-45 translate-y-[10px] bg-violet-80 rounded-2xl'
                      : 'translate-y-0 rounded-2xl'
                      }`}
                  />
                  <span
                    className={`block h-0.5 w-full bg-current transition-all duration-200 ease-in-out ${isMenuOpen
                      ? 'opacity-0 bg-violet-80'
                      : 'opacity-100 rounded-2xl'
                      }`}
                  />
                  <span
                    className={`block h-0.5 w-full bg-current transform transition-all duration-300 ease-in-out origin-center ${isMenuOpen
                      ? '-rotate-45 -translate-y-[6px] bg-violet-80 rounded-2xl'
                      : 'translate-y-0 rounded-2xl'
                      }`}
                  />
                </div>
              </button>

              {/* Logo */}
              <Link href="/" className="flex items-center space-x-2 z-50">
                <Image
                  src={navbarData.header_logo.image.url ? navbarData.header_logo.image.url : "/Dhamechalogo.png"}
                  alt="logo"
                  width={173}
                  height={34}
                  className="w-35 sm:w-40 lg:w-44"
                  objectPosition="center"
                />
              </Link>

              <div className='md:hidden flex gap-4'>
                <div className='search-bar'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M14 24C19.5228 24 24 19.5228 24 14C24 8.47715 19.5228 4 14 4C8.47715 4 4 8.47715 4 14C4 19.5228 8.47715 24 14 24Z" stroke="#1E1E1E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M21.0713 21.0713L28 28" stroke="#1E1E1E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>

                {/* Login Button - Desktop only */}
                <Link
                  href="/login"
                  className="flex items-center space-x-2 text-foreground hover:text-violet-80 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M7.97461 24.9212C8.727 23.4393 9.87506 22.1946 11.2915 21.3251C12.708 20.4557 14.3376 19.9955 15.9996 19.9955C17.6616 19.9955 19.2912 20.4557 20.7077 21.3251C22.1242 22.1946 23.2722 23.4393 24.0246 24.9212" stroke="#1E1E1E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z" stroke="#1E1E1E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M16 20C18.7614 20 21 17.7614 21 15C21 12.2386 18.7614 10 16 10C13.2386 10 11 12.2386 11 15C11 17.7614 13.2386 20 16 20Z" stroke="#1E1E1E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </Link>
              </div>


              {/* Desktop Navigation - Hidden on tablets and below */}
              <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
                {navbarData.nav_menus.map((item) => (
                  <Link
                    key={item.title}
                    href={item.link ? item.link : '/'}
                    className={`transition-colors hover:text-violet-80 ${isActive(item.link ? item.link : '/')
                      ? 'text-violet-80 font-medium'
                      : 'text-foreground'
                      }`}
                  >
                    <AnimateTextOnHover
                      staggered
                      activeHover={isActive(item.link ? item.link : '/')}
                      className="nav text-nav-item" // Pass the typography classes here
                    >
                      {item.title}
                    </AnimateTextOnHover>
                  </Link>
                ))}
              </nav>

              {/* Desktop Search and Login - Hidden on tablets and below */}
              <div className="hidden lg:flex items-center space-x-4">
                {/* Desktop Search Bar */}
                <SearchInput containerClassName="w-48 xl:w-64" />

                {/* Login Button - Desktop only */}
                <Link
                  href="/login"
                  className="flex items-center space-x-2 text-foreground hover:text-violet-80 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5.9812 18.6909C6.54549 17.5795 7.40654 16.6459 8.4689 15.9939C9.53126 15.3418 10.7534 14.9966 12 14.9966C13.2465 14.9966 14.4686 15.3418 15.531 15.9939C16.5934 16.6459 17.4544 17.5795 18.0187 18.6909" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 15C14.0711 15 15.75 13.3211 15.75 11.25C15.75 9.17893 14.0711 7.5 12 7.5C9.92893 7.5 8.25 9.17893 8.25 11.25C8.25 13.3211 9.92893 15 12 15Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <AnimateTextOnHover
                    staggered
                    activeHover={isActive("/login")}
                    className="text-inherit text-button-m"
                  >
                    Login
                  </AnimateTextOnHover>
                </Link>
              </div>


            </div>
          </div>
        </header>
      </div>

      {/* Mobile/Tablet Navigation Menu - Fixed positioning */}
      <div
        className={`lg:hidden fixed inset-x-0 bg-white border-t border-grey-10 h-full shadow-lg transition-all duration-300 ease-in-out z-40 ${isMenuOpen
          ? 'max-h-screen opacity-100 visible'
          : 'max-h-0 opacity-0 invisible overflow-hidden'
          }`}
        style={{ top: 'var(--header-height, 104px)' }}
      >
        {/* Mobile/Tablet Search */}
        {/* <div className="p-4 border-b border-grey-10">
          <SearchInput placeholder="Search products..." />
        </div> */}

        {/* Mobile/Tablet Navigation Links */}
        <nav className="py-2 px-5">
          {navbarData.nav_menus.map((item, index) => (
            <Link
              key={item.title}
              href={item.link ? item.link : '/'}
              className={`block py-6 hover:bg-grey-5 transition-all duration-200 transform border-b border-[var(--color-violet-5)] ${isActive(item.link ? item.link : '/')
                ? ''
                : ''
                }`}
              onClick={() => setIsMenuOpen(false)}
              style={{
                animationDelay: isMenuOpen ? `${index * 50}ms` : '0ms',
              }}
            >
              <Typography variant="nav">
                {item.title}
              </Typography>
            </Link>
          ))}
        </nav>

        {/* Mobile/Tablet Footer Actions */}
        {/* <div className="p-4 border-t border-grey-10 space-y-3 hidden">
          <Link
            href="/login"
            className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-violet-80 text-white rounded-lg hover:bg-violet-100 transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5.9812 18.6909C6.54549 17.5795 7.40654 16.6459 8.4689 15.9939C9.53126 15.3418 10.7534 14.9966 12 14.9966C13.2465 14.9966 14.4686 15.3418 15.531 15.9939C16.5934 16.6459 17.4544 17.5795 18.0187 18.6909" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 15C14.0711 15 15.75 13.3211 15.75 11.25C15.75 9.17893 14.0711 7.5 12 7.5C9.92893 7.5 8.25 9.17893 8.25 11.25C8.25 13.3211 9.92893 15 12 15Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <Typography variant="button-m" className="text-white">
              Login / Register
            </Typography>
          </Link>
        </div> */}
      </div>

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
          style={{ top: 'var(--header-height, 104px)' }}
        />
      )}

      {/* Spacer to prevent content from hiding under fixed header */}
      <div className=""></div>

      {/* Add CSS for menu item animations and header height variable */}
      <style jsx>{`
        :root {
          --header-height: 136px; /* Adjust this based on your actual header height */
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        nav a {
          animation: ${isMenuOpen ? 'slideIn 0.3s ease-out forwards' : 'none'};
        }
      `}</style>
    </>
  );
};

export default Header;