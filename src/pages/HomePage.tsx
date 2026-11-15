import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  BUSINESS_INFO,
  BOOKING_POLICY,
  OFFICIAL_MEDIA,
  PageRoute,
  SERVICE_OFFERINGS,
  VERIFIED_REVIEWS,
} from '../data/businessData';
import { BorderlessCta } from '../components/BorderlessCta';
import { SafeImage } from '../components/SafeImage';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface HomePageProps {
  onNavigate: (route: PageRoute, serviceOption?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'home');

  const [reviewOffset, setReviewOffset] = useState(0);
  const pageSize = 3;
  const maxOffset = Math.max(0, VERIFIED_REVIEWS.length - pageSize);
  const visibleReviews = VERIFIED_REVIEWS.slice(reviewOffset, reviewOffset + pageSize);

  return (
    <div ref={pageRef}>
      {/* 1. CINEMATIC FULL-WIDTH HERO (extends behind transparent navbar) */}
      <section className="relative min-h-[94vh] w-full flex items-end overflow-hidden bg-[#344740]">
        <div
          data-hero-parallax
          className="absolute inset-0 -top-12 -bottom-12 will-change-transform"
        >
          <SafeImage
            src={OFFICIAL_MEDIA.heroKitchen}
            alt="Sunlit coastal British Columbia kitchen with clean white quartz island and evergreen views"
            className="w-full h-full object-cover object-center"
          />
        </div>
        {/* Subtle localized directional contrast scrim — preserves bright coastal daylight */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-[#1a2824]/84 via-[#1a2824]/38 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-40 pb-16 md:pb-24">
          <div className="max-w-3xl text-white">
            <p
              data-hero-reveal
              className="text-xs md:text-sm font-semibold tracking-widest uppercase text-[#C6E9E3] mb-4"
            >
              {BUSINESS_INFO.name} · {BUSINESS_INFO.location}
            </p>
            <h1
              data-hero-reveal
              className="font-display font-bold text-[clamp(2.65rem,5.8vw,5rem)] leading-[1.04] tracking-tight text-white"
            >
              A fresher home.
              <br />
              A more <em className="font-semibold italic text-[#F2D477]">beautiful</em> feeling.
            </h1>
            <p
              data-hero-reveal
              className="mt-6 text-lg md:text-xl text-[#FFFDF6]/92 max-w-2xl leading-relaxed font-normal"
            >
              Thoughtful residential cleaning with attention to every detail. Making homes feel
              fresh, comfortable, and beautifully cared for across Sooke and Greater Victoria.
            </p>
            <div
              data-hero-reveal
              className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4"
            >
              <BorderlessCta
                label="REQUEST A WALKTHROUGH"
                href="/contact"
                onClick={() => onNavigate('/contact')}
                tone="light"
                className="text-base"
              />
              <BorderlessCta
                label="GET IN TOUCH"
                href={BUSINESS_INFO.phoneHref}
                tone="light"
                className="text-base opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PERSONAL BUSINESS INTRODUCTION — Warm Ivory (#FFFDF6) */}
      <section className="bg-[#FFFDF6] text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div data-scroll-reveal className="lg:col-span-6 space-y-6">
            <p className="text-xs font-bold tracking-widest uppercase text-[#258B83]">
              {BUSINESS_INFO.tagline}
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.08] tracking-tight">
              Independent residential care with a genuine human touch.
            </h2>
            <p className="text-base md:text-lg text-[#344740]/85 leading-relaxed max-w-xl">
              {BUSINESS_INFO.aboutExact}
            </p>
            <div className="pt-5 border-t border-[#344740]/15 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="font-semibold text-[#344740]">Our Booking Policy</p>
                <p className="text-[#344740]/75 mt-1">{BOOKING_POLICY.walkthroughRequirement}</p>
              </div>
              <div>
                <p className="font-semibold text-[#344740]">Current Availability</p>
                <p className="text-[#344740]/75 mt-1">
                  {BOOKING_POLICY.currentFocus}
                </p>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-x-8 gap-y-4">
              <BorderlessCta
                label="MEET JESS & OUR WORK"
                href="/about"
                onClick={() => onNavigate('/about')}
                tone="teal"
              />
              <BorderlessCta
                label="VIEW SETMORE PROFILE"
                href={BUSINESS_INFO.setmoreUrl}
                external
                tone="dark"
              />
            </div>
          </div>

          <div data-scroll-reveal className="lg:col-span-6">
            <figure className="w-full">
              <div className="aspect-[4/5] max-h-[620px] w-full overflow-hidden bg-[#F5F2E9]">
                <SafeImage
                  src={OFFICIAL_MEDIA.ownerPortrait}
                  alt={OFFICIAL_MEDIA.ownerPortraitAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#344740]/70 flex items-center justify-between gap-4">
                <span>Jess — Owner &amp; Independent Cleaner, Sooke BC</span>
                <span>Official Setmore Profile Photo</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. CLEANING SERVICE OVERVIEW — Pale Mint (#E8F4EC) */}
      <section className="bg-[#E8F4EC] text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div
            data-scroll-reveal
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#344740]/15"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest uppercase text-[#258B83] mb-3">
                Cleaning Services
              </p>
              <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.08] tracking-tight">
                Focused on detailed, larger residential cleans.
              </h2>
            </div>
            <p className="text-sm text-[#344740]/80 max-w-md leading-relaxed">
              {BOOKING_POLICY.weeklyPolicy} {BOOKING_POLICY.onlineBookingStatus}
            </p>
          </div>

          {/* Unboxed Editorial Numbered Rows */}
          <div className="divide-y divide-[#344740]/15">
            {SERVICE_OFFERINGS.map((service) => (
              <div
                key={service.id}
                data-scroll-reveal
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline group"
              >
                <div className="lg:col-span-2 flex items-baseline gap-4">
                  <span className="font-display text-2xl font-bold text-[#258B83] tabular-nums">
                    {service.number}
                  </span>
                  <span className="text-xs font-medium text-[#344740]/70">
                    {service.availability}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight group-hover:text-[#258B83] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#258B83] tabular-nums">
                    {service.rate} · {service.typicalDuration}
                  </p>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-base text-[#344740]/85 leading-relaxed">
                    {service.summary}
                  </p>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <BorderlessCta
                    label="REQUEST WALKTHROUGH"
                    href="/contact"
                    onClick={() => onNavigate('/contact', service.contactServiceValue)}
                    tone="dark"
                    className="text-sm"
                  />
                </div>
              </div>
            ))}
          </div>

          <div data-scroll-reveal className="pt-10 border-t border-[#344740]/15 flex flex-wrap items-center justify-between gap-6">
            <BorderlessCta
              label="EXPLORE ALL SERVICES & RATES"
              href="/services"
              onClick={() => onNavigate('/services')}
              tone="teal"
              className="text-base"
            />
            <BorderlessCta
              label="CHECKOUT SETMORE RATES GALLERY"
              href={BUSINESS_INFO.setmoreGalleryUrl}
              external
              tone="dark"
              className="text-sm"
            />
          </div>
        </div>
      </section>

      {/* 4. AUTHENTIC BEFORE-AND-AFTER TRANSFORMATION — Soft Cream (#F5F2E9) */}
      <section className="bg-[#F5F2E9] text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div data-scroll-reveal className="lg:col-span-6 order-2 lg:order-1">
            <figure className="w-full">
              <div className="aspect-[9/14] max-h-[680px] w-full overflow-hidden bg-[#FFFDF6]">
                <SafeImage
                  src={OFFICIAL_MEDIA.beforeAfterBathroom}
                  alt={OFFICIAL_MEDIA.beforeAfterBathroomAlt}
                  loading="lazy"
                  className="w-full h-full object-contain bg-[#FFFDF6]"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#344740]/70">
                Authentic completed work shared by Jess Cleaning ({BUSINESS_INFO.instagramHandle}) —
                shower glass water-stain restoration and bathroom fixture detailing.
              </figcaption>
            </figure>
          </div>

          <div data-scroll-reveal className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <p className="text-xs font-bold tracking-widest uppercase text-[#258B83]">
              Real Cleaning Transformations
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.08] tracking-tight">
              The kind of detail you notice the moment you walk back in.
            </h2>
            <p className="text-base md:text-lg text-[#344740]/85 leading-relaxed max-w-xl">
              From mineral buildup on frameless shower doors to the hinges, baseboards, and corners
              easy to overlook during hurried routines, Jess brings her own supplies and gives every
              washroom and kitchen methodical attention.
            </p>
            <div className="pt-4 border-t border-[#344740]/15 space-y-3 text-sm text-[#344740]/85">
              <p>Hard-water glass descaling · Chrome &amp; tile brightening</p>
              <p>Sanitised fixtures, hinges, grout lines, and trim</p>
              <p>More real before-and-after reels on {BUSINESS_INFO.instagramHandle}</p>
            </div>
            <div className="pt-2 flex flex-wrap gap-x-10 gap-y-4">
              <BorderlessCta
                label="VIEW OUR WORK & GALLERY"
                href="/about"
                onClick={() => onNavigate('/about')}
                tone="teal"
              />
              <BorderlessCta
                label="FOLLOW @JESS.CLEANING"
                href={BUSINESS_INFO.instagramUrl}
                external
                tone="dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. DETAIL-ORIENTED RESIDENTIAL FINISHING — Sky Mist (#EAF3F2) */}
      <section className="bg-[#EAF3F2] text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-scroll-reveal className="lg:col-span-5 space-y-6">
            <p className="text-xs font-bold tracking-widest uppercase text-[#258B83]">
              Thoughtful Preparation
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl leading-[1.1] tracking-tight">
              Move-out ready clarity, quiet order, and clear communication.
            </h2>
            <p className="text-base text-[#344740]/85 leading-relaxed">
              Preparing a home for sale, closing a tenancy, or settling in after renovations calls
              for dependable timing and clear standards. Jess checks in on your priorities,
              arrives prepared, and leaves countertops, sinks, and floors gleaming.
            </p>
            <BorderlessCta
              label="SEE BOOKING POLICY & RATES"
              href="/services"
              onClick={() => onNavigate('/services')}
              tone="dark"
            />
          </div>

          <div data-scroll-reveal className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure>
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={OFFICIAL_MEDIA.editorialDetails}
                  alt="Editorial sunlit quartz kitchen countertop and polished brass faucet"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#344740]/70">
                Editorial interior mood — spotless kitchen surfaces &amp; sinks
              </figcaption>
            </figure>
            <figure>
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={OFFICIAL_MEDIA.editorialBath}
                  alt="Editorial spotless glass shower and stone vanity in bright coastal bathroom"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-[#344740]/70">
                Editorial interior mood — calm washroom reset
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED CUSTOMER FEEDBACK — Warm Ivory (#FFFDF6) */}
      <section className="bg-[#FFFDF6] text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div
            data-scroll-reveal
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#344740]/15"
          >
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-[#258B83] mb-3">
                Verified Setmore Reviews · Highest Rated
              </p>
              <div className="flex items-baseline gap-6 flex-wrap">
                <h2 className="font-display font-bold text-5xl md:text-6xl tracking-tight tabular-nums">
                  5.0 / 5
                </h2>
                <p className="text-lg font-medium text-[#344740]">
                  {BUSINESS_INFO.reviewSummary.label} (84 five-star · 0 below five)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReviewOffset((o) => Math.max(0, o - 1))}
                  disabled={reviewOffset === 0}
                  aria-label="Previous reviews"
                  className="w-11 h-11 inline-flex items-center justify-center bg-transparent border-0 text-[#344740] disabled:opacity-30 hover:text-[#258B83] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs font-semibold tabular-nums text-[#344740]/70">
                  {reviewOffset + 1}–{Math.min(reviewOffset + pageSize, VERIFIED_REVIEWS.length)} of{' '}
                  {VERIFIED_REVIEWS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setReviewOffset((o) => Math.min(maxOffset, o + 1))}
                  disabled={reviewOffset >= maxOffset}
                  aria-label="Next reviews"
                  className="w-11 h-11 inline-flex items-center justify-center bg-transparent border-0 text-[#344740] disabled:opacity-30 hover:text-[#258B83] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <BorderlessCta
                label="ALL 84 ON SETMORE"
                href={BUSINESS_INFO.setmoreReviewsUrl}
                external
                tone="teal"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 pt-12">
            {visibleReviews.map((rev) => (
              <blockquote key={rev.id} data-scroll-reveal className="space-y-4">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#258B83]">
                  5.0 ★ · {rev.source}
                </p>
                <p className="text-base md:text-lg text-[#344740] leading-relaxed">
                  “{rev.quote}”
                </p>
                <footer className="text-sm text-[#344740]/70 pt-2 border-t border-[#344740]/12">
                  <span className="font-semibold text-[#344740]">{rev.author}</span> ·{' '}
                  {rev.dateLabel}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SERVICE AREAS & WALKTHROUGH INVITATION — Fresh Sage (#9BC5A8) */}
      <section className="bg-[#9BC5A8]/45 text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-scroll-reveal className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold tracking-widest uppercase text-[#258B83]">
              Sooke &amp; Greater Victoria, BC
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.08] tracking-tight">
              Serving homes across Sooke, Langford, Victoria, and Sidney.
            </h2>
            <p className="text-base md:text-lg text-[#344740]/85 max-w-2xl leading-relaxed">
              Every engagement starts with a free 30-minute walkthrough at your home so Jess can
              understand your priorities, walk through rooms together, and provide clear pricing
              with zero surprises.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#344740]">
              {BUSINESS_INFO.serviceAreas.map((area, i) => (
                <span key={area.name}>
                  {area.name}, BC
                  {i < BUSINESS_INFO.serviceAreas.length - 1 ? '  ·' : ''}
                </span>
              ))}
            </div>
          </div>

          <div
            data-scroll-reveal
            className="lg:col-span-5 lg:pl-12 lg:border-l border-[#344740]/20 space-y-6"
          >
            <p className="text-sm font-semibold text-[#344740]">
              Hours: {BUSINESS_INFO.hours}
            </p>
            <div className="space-y-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="block font-display text-3xl font-bold text-[#344740] hover:text-[#258B83] transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="block text-base text-[#344740]/85 hover:text-[#258B83] transition-colors"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
            <div className="pt-2">
              <BorderlessCta
                label="REQUEST A WALKTHROUGH"
                href="/contact"
                onClick={() => onNavigate('/contact')}
                tone="teal"
                className="text-base"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
