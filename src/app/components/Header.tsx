// components/layouts/Header.tsx
'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Typography from '@/app/components/typography';
import Marquee from '@/app/components/ui/marquee';
import SearchInput from '@/app/components/search/search';
import Image from 'next/image';
import AnimateTextOnHover from "./ui/AnimateTextOnHover";
import { DataProps } from '@/types/headerFooter.type';

interface HeaderComponentProps {
  navbarData: DataProps['header'];
}

const Header = ({ navbarData }: HeaderComponentProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const pathname = usePathname();
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => {
    return pathname === href;
  };

  // Close mobile search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobileSearchOpen &&
        mobileSearchRef.current &&
        !mobileSearchRef.current.contains(event.target as Node) &&
        searchButtonRef.current &&
        !searchButtonRef.current.contains(event.target as Node)
      ) {
        setIsMobileSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileSearchOpen]);

  // Close mobile search when route changes
  useEffect(() => {
    setIsMobileSearchOpen(false);
    setIsMenuOpen(false);
  }, [pathname]);

  // Handle ESC key to close mobile search
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isMobileSearchOpen) {
        setIsMobileSearchOpen(false);
      }
    };

    if (isMobileSearchOpen) {
      document.addEventListener('keydown', handleEscKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isMobileSearchOpen]);

  const toggleMobileSearch = () => {
    setIsMobileSearchOpen(!isMobileSearchOpen);
    setIsMenuOpen(false); // Close menu if open
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsMobileSearchOpen(false); // Close search if open
  };

  return (
    <>
      {/* Fixed Header Container - z-50 for base header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white">
        {/* Top Banner with Marquee */}
        <Marquee text={navbarData.hearder_scroll_text} />

        {/* Main Header */}
        <header className="bg-background border-b border-grey-10">
          <div className="w-full px-[20px] lg:px-[40px] mx-auto">
            <div className="flex items-center justify-between h-16 lg:h-20">
              {/* Mobile/Tablet Menu Button - Visible on tablets and below */}
              <button
                className="xl:hidden relative w-10 h-10 flex items-center justify-center focus:outline-none"
                onClick={toggleMenu}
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


              <div className='flex gap-8.5 items-center  h-full'>
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                  <Image
                    src={navbarData.header_logo.image.url ? navbarData.header_logo.image.url : "/Dhamechalogo.png"}
                    alt="logo"
                    width={173}
                    height={34}
                    className="w-35 sm:w-40 lg:w-44"
                    objectPosition="center"
                  />
                </Link>

                {/* Desktop Navigation - Hidden on tablets and below */}
                <nav className="hidden xl:flex items-center space-x-6 xl:space-x-8">
                  {navbarData.nav_menus.map((item) => (
                    <Link
                      key={item.title}
                      href={item.link ? item.link : '/'}
                      className={`transition-colors hover:text-[var(--color-violet-80)] ${isActive(item.link ? item.link : '/')
                        ? 'text-[var(--color-violet-80)] !font-medium'
                        : 'text-foreground'
                        }`}
                    >
                      <AnimateTextOnHover
                        staggered
                        activeHover={isActive(item.link ? item.link : '/')}
                        className="nav text-nav-item"
                      >
                        {item.title}
                      </AnimateTextOnHover>
                    </Link>
                  ))}
                </nav>
              </div>


              {/* Mobile Search and Login Icons */}
              <div className='xl:hidden flex gap-4'>
                {/* Search Icon Button */}
                <button
                  ref={searchButtonRef}
                  onClick={toggleMobileSearch}
                  className={`search-bar transition-colors ${isMobileSearchOpen ? 'text-violet-80' : 'text-foreground'
                    } hover:text-violet-80`}
                  aria-label="Toggle search"
                  aria-expanded={isMobileSearchOpen}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path
                      d="M14 24C19.5228 24 24 19.5228 24 14C24 8.47715 19.5228 4 14 4C8.47715 4 4 8.47715 4 14C4 19.5228 8.47715 24 14 24Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21.0713 21.0713L28 28"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {/* Login Button */}
                <Link
                  href="/login"
                  className="flex items-center space-x-2 text-foreground hover:text-violet-80 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path
                      d="M7.97461 24.9212C8.727 23.4393 9.87506 22.1946 11.2915 21.3251C12.708 20.4557 14.3376 19.9955 15.9996 19.9955C17.6616 19.9955 19.2912 20.4557 20.7077 21.3251C22.1242 22.1946 23.2722 23.4393 24.0246 24.9212"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16 28C22.6274 28 28 22.6274 28 16C28 9.37258 22.6274 4 16 4C9.37258 4 4 9.37258 4 16C4 22.6274 9.37258 28 16 28Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16 20C18.7614 20 21 17.7614 21 15C21 12.2386 18.7614 10 16 10C13.2386 10 11 12.2386 11 15C11 17.7614 13.2386 20 16 20Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>



              {/* Desktop Search and Login - Hidden on tablets and below */}
              <div className="hidden xl:flex items-center space-x-4">
                {/* Desktop Search Bar */}
                <SearchInput containerClassName="w-48 xl:w-64" />

                {/* Login Button - Desktop only */}
                <Link
                  href="/login"
                  className="flex items-center space-x-2 text-foreground hover:text-violet-80 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5.9812 18.6909C6.54549 17.5795 7.40654 16.6459 8.4689 15.9939C9.53126 15.3418 10.7534 14.9966 12 14.9966C13.2465 14.9966 14.4686 15.3418 15.531 15.9939C16.5934 16.6459 17.4544 17.5795 18.0187 18.6909"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 15C14.0711 15 15.75 13.3211 15.75 11.25C15.75 9.17893 14.0711 7.5 12 7.5C9.92893 7.5 8.25 9.17893 8.25 11.25C8.25 13.3211 9.92893 15 12 15Z"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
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

        {/* Mobile Search Bar - Slides down smoothly - z-[60] to be above content but below dropdown */}
        <div
          ref={mobileSearchRef}
          className={`md:hidden bg-white border-b border-grey-10 transition-all duration-300 ease-in-out relative z-[60] ${isMobileSearchOpen
            ? 'max-h-20 opacity-100 overflow-visible'
            : 'max-h-0 opacity-0 overflow-hidden'
            }`}
        >
          <div className="px-4 py-3">
            <SearchInput
              containerClassName="w-full"
              showSuggestions={true}
              autoFocus={isMobileSearchOpen}
              dropdownZIndex={70} // Pass higher z-index for dropdown
            />
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Navigation Menu - Fixed positioning - z-40 below search */}
      <div
        className={`lg:hidden fixed inset-x-0 bg-white border-t border-grey-10 h-full shadow-lg transition-all duration-300 ease-in-out z-40 ${isMenuOpen
          ? 'max-h-screen opacity-100 visible'
          : 'max-h-0 opacity-0 invisible overflow-hidden'
          }`}
        style={{
          top: isMobileSearchOpen
            ? 'calc(var(--header-height, 104px) + 68px)'
            : 'var(--header-height, 104px)'
        }}
      >
        {/* Mobile/Tablet Navigation Links */}
        <nav className="py-2 px-5">
          {navbarData.nav_menus.map((item, index) => (
            <Link
              key={item.title}
              href={item.link ? item.link : '/'}
              className={`block py-6 hover:bg-grey-5 transition-all duration-200 transform border-b border-[var(--color-violet-5)] ${isActive(item.link ? item.link : '/') ? '' : ''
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
      </div>

      {/* Overlay for mobile menu - z-30 below everything */}
      {isMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
          style={{
            top: isMobileSearchOpen
              ? 'calc(var(--header-height, 104px) + 68px)'
              : 'var(--header-height, 104px)'
          }}
        />
      )}

      {/* Spacer to prevent content from hiding under fixed header */}
      <div className=""></div>

      {/* Add CSS for menu item animations and header height variable */}
      <style jsx>{`
        :root {
          --header-height: 104px; /* Adjust this based on your actual header height */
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