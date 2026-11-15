import React, { useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  BOOKING_POLICY,
  BUSINESS_INFO,
  OFFICIAL_MEDIA,
  PageRoute,
  SERVICE_OFFERINGS,
} from '../data/businessData';
import { BorderlessCta } from '../components/BorderlessCta';
import { SafeImage } from '../components/SafeImage';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, serviceOption?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'services');
  const [expandedService, setExpandedService] = useState<string | null>(null);

  return (
    <div ref={pageRef}>
      {/* Full-bleed Photographic Top Banner behind Transparent Navbar */}
      <section className="relative min-h-[70vh] w-full flex items-end overflow-hidden bg-[#344740]">
        <div data-hero-parallax className="absolute inset-0 -top-10 -bottom-10">
          <SafeImage
            src={OFFICIAL_MEDIA.editorialMoveout}
            alt="Sunlit empty residential living room with freshly cleaned hardwood floors and coastal trees"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-tr from-[#1a2824]/84 via-[#1a2824]/40 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-40 pb-16">
          <p
            data-hero-reveal
            className="text-xs md:text-sm font-semibold tracking-widest uppercase text-[#C6E9E3] mb-3"
          >
            Cleaning Services · Sooke &amp; Greater Victoria
          </p>
          <h1
            data-hero-reveal
            className="font-display font-bold text-[clamp(2.35rem,5vw,4.35rem)] leading-[1.06] tracking-tight text-white max-w-3xl"
          >
            Detailed residential cleaning tailored to larger projects.
          </h1>
          <p
            data-hero-reveal
            className="mt-5 text-lg text-[#FFFDF6]/90 max-w-2xl leading-relaxed"
          >
            Every cleaning scope and rate is confirmed transparently during a complimentary
            30-minute walkthrough at your property.
          </p>
        </div>
      </section>

      {/* Official Setmore Booking Policy Band — Warm Sunshine / Soft Cream */}
      <section className="bg-[#F2D477]/28 text-[#344740] py-16 px-6 md:px-12 border-b border-[#344740]/12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-bold tracking-widest uppercase text-[#258B83]">
              Official Setmore Notice
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl">
              {BOOKING_POLICY.title}
            </h2>
            <p className="text-sm text-[#344740]/80 pt-1">
              {BOOKING_POLICY.onlineBookingStatus}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 text-base text-[#344740]">
              {BOOKING_POLICY.bullets.map((bullet, idx) => (
                <li
                  key={bullet}
                  className="pt-3 border-t border-[#344740]/15 flex items-baseline gap-3"
                >
                  <span className="font-display font-bold text-[#258B83] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#344740]/15 flex flex-wrap items-center justify-between gap-6">
              <BorderlessCta
                label="REQUEST A WALKTHROUGH"
                href="/contact"
                onClick={() => onNavigate('/contact')}
                tone="teal"
              />
              <BorderlessCta
                label="OPEN JESS CLEANING ON SETMORE"
                href={BUSINESS_INFO.setmoreUrl}
                external
                tone="dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Alternating Editorial Service Sections (Zero Cards) */}
      {SERVICE_OFFERINGS.map((service, index) => {
        const imageFirst = index % 2 === 1;
        const isExpanded = expandedService === service.id;

        return (
          <section
            key={service.id}
            id={service.id}
            className={`${service.bgClass} text-[#344740] py-20 md:py-28 px-6 md:px-12 border-b border-[#344740]/10`}
          >
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Text Column */}
              <div
                data-scroll-reveal
                className={`lg:col-span-6 space-y-6 ${
                  imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex flex-wrap items-baseline gap-4 text-sm">
                  <span className="font-display text-3xl font-bold text-[#258B83] tabular-nums">
                    {service.number}
                  </span>
                  <span className="font-semibold text-[#344740]/75">
                    {service.availability}
                  </span>
                </div>

                <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.08] tracking-tight">
                  {service.title}
                </h2>

                <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 pb-4 border-b border-[#344740]/15 text-sm md:text-base tabular-nums">
                  <span className="font-bold text-[#258B83]">{service.rate}</span>
                  <span className="text-[#344740]/75">{service.typicalDuration}</span>
                </div>

                <p className="text-base md:text-lg text-[#344740]/85 leading-relaxed">
                  {service.description}
                </p>

                {/* Unboxed Interactive Checklist Toggle */}
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedService(isExpanded ? null : service.id)
                    }
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-2 py-2 bg-transparent border-0 text-sm font-bold text-[#258B83] hover:text-[#344740] cursor-pointer transition-colors"
                  >
                    <span>
                      {isExpanded ? 'Hide included scope details' : 'View included scope & policy notes'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="pt-4 mt-2 border-t border-[#344740]/15 space-y-4">
                      <ul className="space-y-3 text-[15px] text-[#344740]/90">
                        {service.scopeNotes.map((note) => (
                          <li
                            key={note}
                            className="pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-[#258B83] before:font-bold"
                          >
                            {note}
                          </li>
                        ))}
                      </ul>
                      {service.policyNote && (
                        <p className="pt-3 border-t border-[#344740]/12 text-sm text-[#344740]/80 leading-relaxed">
                          <strong className="font-semibold text-[#344740]">Booking note: </strong>
                          {service.policyNote}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="pt-3">
                  <BorderlessCta
                    label={`REQUEST WALKTHROUGH FOR ${service.title.toUpperCase()}`}
                    href="/contact"
                    onClick={() => onNavigate('/contact', service.contactServiceValue)}
                    tone="teal"
                    className="text-sm"
                  />
                </div>
              </div>

              {/* Image Column */}
              <div
                data-scroll-reveal
                className={`lg:col-span-6 ${imageFirst ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <figure>
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs text-[#344740]/65">
                    {service.imageCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>
        );
      })}

      {/* Official Setmore Rates Overview Strip — Soft Cream (#F5F2E9) */}
      <section className="bg-[#F5F2E9] text-[#344740] py-20 px-6 md:px-12 border-b border-[#344740]/12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-scroll-reveal className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold tracking-widest uppercase text-[#258B83]">
              Setmore Gallery Reference
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
              Transparent hourly rates published on Setmore.
            </h2>
            <p className="text-base text-[#344740]/85 leading-relaxed">
              Rates are confirmed per cleaner per hour after a complimentary 30-minute walkthrough.
              Check out Jess’s official Setmore gallery for current service rates and photos.
            </p>
            <BorderlessCta
              label="VIEW SETMORE GALLERY"
              href={BUSINESS_INFO.setmoreGalleryUrl}
              external
              tone="teal"
            />
          </div>

          <figure data-scroll-reveal className="lg:col-span-7">
            <div className="w-full overflow-hidden bg-white">
              <SafeImage
                src={OFFICIAL_MEDIA.officialRatesSheet}
                alt={OFFICIAL_MEDIA.officialRatesSheetAlt}
                loading="lazy"
                className="w-full h-auto object-contain"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#344740]/70">
              Official Setmore gallery snapshot — Jess Cleaning service list &amp; hourly rates.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Final Walkthrough Invitation Band */}
      <section className="bg-[#258B83] text-white py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-bold tracking-widest uppercase text-[#C6E9E3]">
              Complimentary 30-Minute Consultation
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">
              Not sure which service fits your home best?
            </h2>
            <p className="text-base text-white/90">
              Let’s walk through your space together in Sooke or Greater Victoria to discuss scope,
              timing, and hourly rates in person.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 shrink-0">
            <BorderlessCta
              label="REQUEST A WALKTHROUGH"
              href="/contact"
              onClick={() => onNavigate('/contact')}
              tone="light"
            />
            <BorderlessCta
              label={`CALL ${BUSINESS_INFO.phoneDisplay}`}
              href={BUSINESS_INFO.phoneHref}
              tone="light"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
