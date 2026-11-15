import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BUSINESS_INFO, PageRoute } from '../data/businessData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#344740] text-[#FFFDF6] pt-20 pb-12 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Row: Large Official Background-Free Logo & Primary Walkthrough Invitation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          <div className="lg:col-span-6 space-y-6">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center"
              aria-label="Jess Cleaning — Home"
            >
              <BrandMark height={96} light />
            </a>
            <p className="text-base md:text-lg text-[#E8F4EC]/90 max-w-md leading-relaxed">
              {BUSINESS_INFO.tagline} {BUSINESS_INFO.positioning} Serving Sooke, Langford,
              Victoria, Sidney, and Greater Victoria.
            </p>
            <div className="pt-1">
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="cta-borderless text-[#F2D477] hover:text-white"
              >
                <span>Request a 30-Minute Walkthrough</span>
                <ArrowRight className="w-4 h-4 cta-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation, Direct Contact, Social & Setmore */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div>
              <h2 className="font-sans text-xs font-bold tracking-widest uppercase text-[#9BC5A8] mb-5">
                Explore
              </h2>
              <ul className="space-y-3 text-[15px]">
                <li>
                  <a
                    href="/"
                    onClick={(e) => handleNav(e, '/')}
                    className="hover:text-[#C6E9E3] transition-colors inline-block py-1"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    onClick={(e) => handleNav(e, '/services')}
                    className="hover:text-[#C6E9E3] transition-colors inline-block py-1"
                  >
                    Cleaning Services
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    onClick={(e) => handleNav(e, '/about')}
                    className="hover:text-[#C6E9E3] transition-colors inline-block py-1"
                  >
                    About Jess &amp; Work
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => handleNav(e, '/contact')}
                    className="hover:text-[#C6E9E3] transition-colors inline-block py-1"
                  >
                    Contact &amp; Walkthrough
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-bold tracking-widest uppercase text-[#9BC5A8] mb-5">
                Get in Touch
              </h2>
              <ul className="space-y-3 text-[15px]">
                <li>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-semibold text-white hover:text-[#F2D477] transition-colors inline-block py-1"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="text-[#E8F4EC]/90 hover:text-[#C6E9E3] transition-colors break-all inline-block py-1"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </li>
                <li className="text-sm text-[#E8F4EC]/75 pt-1">
                  {BUSINESS_INFO.location}
                </li>
                <li className="text-sm text-[#E8F4EC]/75">
                  {BUSINESS_INFO.hours}
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-xs font-bold tracking-widest uppercase text-[#9BC5A8] mb-5">
                Social &amp; Setmore
              </h2>
              <ul className="space-y-3 text-[15px]">
                <li>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#E9A28F] transition-colors py-1"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#C6E9E3] transition-colors py-1"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.setmoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#F2D477] transition-colors py-1"
                  >
                    <span>Setmore Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.setmoreReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#F2D477] transition-colors py-1"
                  >
                    <span>5.0 ★ · 84 Reviews</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Service Coverage Row */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-[#E8F4EC]/75">
          <p>
            Serving Sooke · Victoria · Langford · Sidney · Greater Victoria, BC
          </p>
          <p>
            © {new Date().getFullYear()} Jess Cleaning. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
