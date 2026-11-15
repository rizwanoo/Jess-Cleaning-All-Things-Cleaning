import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PageRoute, BUSINESS_INFO } from '../data/businessData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'Services', route: '/services' },
  { label: 'About & Work', route: '/about' },
  { label: 'Contact', route: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  const useLightText = !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFDF6]/95 backdrop-blur-md text-[#344740] border-b border-[#344740]/12'
            : 'bg-gradient-to-b from-[#1f2e29]/62 via-[#1f2e29]/24 to-transparent text-white'
        }`}
      >
        {/* Subtle 1.5px editorial reading progress line */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-[#258B83] origin-left transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-22 md:h-26 flex items-center justify-between gap-8">
          {/* Zone 1: Enlarged background-free official Jess Cleaning logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center whitespace-nowrap shrink-0 py-1"
            aria-label="Jess Cleaning — Return to homepage"
          >
            <span className="hidden md:inline-flex">
              <BrandMark height={64} light={useLightText} />
            </span>
            <span className="inline-flex md:hidden">
              <BrandMark height={50} light={useLightText} />
            </span>
          </a>

          {/* Zone 2: 4 single-line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9 text-[15px]"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  data-active={active}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`nav-link-editorial transition-colors duration-200 ${
                    useLightText
                      ? 'text-white hover:text-[#C6E9E3]'
                      : active
                        ? 'text-[#258B83]'
                        : 'text-[#344740] hover:text-[#258B83]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Borderless Primary Action */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className={`cta-borderless text-sm ${
                useLightText
                  ? 'text-white hover:text-[#F2D477]'
                  : 'text-[#258B83] hover:text-[#344740]'
              }`}
            >
              <span>Request a Walkthrough</span>
              <ArrowRight className="w-4 h-4 cta-arrow shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Trigger (>= 44px touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 bg-transparent border-0 ${
              useLightText ? 'text-white' : 'text-[#344740]'
            }`}
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-30 bg-[#FFFDF6] text-[#344740] pt-28 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
        >
          <nav className="flex flex-col gap-2 border-t border-[#344740]/12 pt-6">
            {NAV_ITEMS.map((item, idx) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  className={`flex items-baseline justify-between py-4 border-b border-[#344740]/12 font-display text-3xl font-bold tracking-tight ${
                    active ? 'text-[#258B83]' : 'text-[#344740]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-sm font-sans font-medium text-[#344740]/55 tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="pt-8 space-y-5">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="cta-borderless text-lg text-[#258B83]"
            >
              <span>Request a Walkthrough</span>
              <ArrowRight className="w-5 h-5 cta-arrow" aria-hidden="true" />
            </a>

            <div className="pt-4 border-t border-[#344740]/12 flex flex-col gap-2 text-sm text-[#344740]/80">
              <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-[#344740] py-1">
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a href={BUSINESS_INFO.emailHref} className="py-1">
                {BUSINESS_INFO.email}
              </a>
              <p className="text-xs text-[#344740]/65">{BUSINESS_INFO.location}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
