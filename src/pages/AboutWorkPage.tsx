import React, { useRef, useState } from 'react';
import {
  BOOKING_POLICY,
  BUSINESS_INFO,
  OFFICIAL_MEDIA,
  PageRoute,
  VERIFIED_REVIEWS,
} from '../data/businessData';
import { BorderlessCta } from '../components/BorderlessCta';
import { SafeImage } from '../components/SafeImage';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface AboutWorkPageProps {
  onNavigate: (route: PageRoute) => void;
}

export const AboutWorkPage: React.FC<AboutWorkPageProps> = ({ onNavigate }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'about');
  const [showAllReviews, setShowAllReviews] = useState(false);

  const displayedReviews = showAllReviews
    ? VERIFIED_REVIEWS
    : VERIFIED_REVIEWS.slice(0, 6);

  return (
    <div ref={pageRef}>
      {/* Top Full-Bleed Photographic Header behind Transparent Navbar */}
      <section className="relative min-h-[70vh] w-full flex items-end overflow-hidden bg-[#344740]">
        <div data-hero-parallax className="absolute inset-0 -top-10 -bottom-10">
          <SafeImage
            src={OFFICIAL_MEDIA.editorialBath}
            alt="Spotless bright residential bathroom with frameless glass shower and stone vanity"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0 bg-gradient-to-tr from-[#1a2824]/84 via-[#1a2824]/38 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-40 pb-16">
          <p
            data-hero-reveal
            className="text-xs md:text-sm font-semibold tracking-widest uppercase text-[#C6E9E3] mb-3"
          >
            About Jess &amp; Our Work
          </p>
          <h1
            data-hero-reveal
            className="font-display font-bold text-[clamp(2.35rem,5vw,4.35rem)] leading-[1.06] tracking-tight text-white max-w-3xl"
          >
            Personal care, clear communication, and pride in every detail.
          </h1>
          <p
            data-hero-reveal
            className="mt-5 text-lg text-[#FFFDF6]/90 max-w-2xl leading-relaxed"
          >
            {BUSINESS_INFO.aboutExact}
          </p>
        </div>
      </section>

      {/* Introduction & Owner Story — Warm Ivory (#FFFDF6) */}
      <section className="bg-[#FFFDF6] text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div data-scroll-reveal className="lg:col-span-5">
            <figure>
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#F5F2E9]">
                <SafeImage
                  src={OFFICIAL_MEDIA.ownerPortrait}
                  alt={OFFICIAL_MEDIA.ownerPortraitAlt}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#344740]/70">
                Jessica — Founder, Jess Cleaning · Shared on Setmore &amp; {BUSINESS_INFO.instagramHandle}
              </figcaption>
            </figure>
          </div>

          <div data-scroll-reveal className="lg:col-span-7 space-y-6">
            <p className="text-xs font-bold tracking-widest uppercase text-[#258B83]">
              Independent · Friendly · Detail-Oriented
            </p>
            <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.08] tracking-tight">
              A personal service—never a faceless franchise.
            </h2>
            <p className="text-base md:text-lg text-[#344740]/85 leading-relaxed">
              When you reach out to Jess Cleaning, you speak directly with Jess. As an independent
              solo cleaner, she personally handles every walkthrough, listens carefully to your
              priorities, arrives on time with everything needed, and oversees every detail of the
              clean.
            </p>
            <p className="text-base md:text-lg text-[#344740]/85 leading-relaxed">
              For larger post-construction clean-ups or big full-home resets, Jess works alongside
              trusted local subcontractors so the entire property is completed efficiently without
              compromising the finish.
            </p>

            {/* Philosophy Highlights without boxes */}
            <div className="pt-6 border-t border-[#344740]/15 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="font-display font-bold text-xl text-[#258B83]">
                  Walkthrough Clarity
                </h3>
                <p className="text-sm text-[#344740]/80 mt-2">
                  Every project starts with a 30-minute visit so priorities, time, and rates are
                  clear upfront.
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-[#258B83]">
                  Supplies Included
                </h3>
                <p className="text-sm text-[#344740]/80 mt-2">
                  Jess arrives prepared with her own tools and cleaning supplies to leave kitchens
                  and baths fresh.
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-[#258B83]">
                  Respect for Home
                </h3>
                <p className="text-sm text-[#344740]/80 mt-2">
                  Friendly, family-comfortable communication and reliable follow-through on every
                  visit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Authentic Work, Setmore Gallery & Official Brand Identity — Soft Cream (#F5F2E9) */}
      <section className="bg-[#F5F2E9] text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto space-y-16">
          <div
            data-scroll-reveal
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#344740]/15"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest uppercase text-[#258B83] mb-3">
                Before &amp; After · Setmore Gallery
              </p>
              <h2 className="font-display font-bold text-3xl md:text-5xl leading-[1.08] tracking-tight">
                Real cleaning results and official business visuals.
              </h2>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <BorderlessCta
                label="SETMORE GALLERY"
                href={BUSINESS_INFO.setmoreGalleryUrl}
                external
                tone="teal"
                className="text-sm"
              />
              <BorderlessCta
                label="INSTAGRAM @JESS.CLEANING"
                href={BUSINESS_INFO.instagramUrl}
                external
                tone="dark"
                className="text-sm"
              />
              <BorderlessCta
                label="FACEBOOK"
                href={BUSINESS_INFO.facebookUrl}
                external
                tone="dark"
                className="text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Real Before & After Transformation */}
            <figure data-scroll-reveal className="lg:col-span-6">
              <div className="aspect-[9/14] max-h-[720px] w-full overflow-hidden bg-[#FFFDF6]">
                <SafeImage
                  src={OFFICIAL_MEDIA.beforeAfterBathroom}
                  alt={OFFICIAL_MEDIA.beforeAfterBathroomAlt}
                  loading="lazy"
                  className="w-full h-full object-contain bg-[#FFFDF6]"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#344740]/75 leading-relaxed">
                <strong>Original Setmore &amp; Instagram Work:</strong> Before-and-after shower
                glass mineral removal and detailed bathroom sanitisation by Jess Cleaning.
              </figcaption>
            </figure>

            {/* Right Column: Official Floral Banner + Business Card + Rates Sheet */}
            <div className="lg:col-span-6 space-y-10">
              <figure data-scroll-reveal>
                <div className="w-full overflow-hidden bg-[#FFFDF6]">
                  <SafeImage
                    src={OFFICIAL_MEDIA.officialBanner}
                    alt={OFFICIAL_MEDIA.officialBannerAlt}
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#344740]/75">
                  <strong>Official Jess Cleaning Header:</strong> Original botanical business
                  banner from Setmore.
                </figcaption>
              </figure>

              <figure data-scroll-reveal>
                <div className="w-full overflow-hidden bg-[#FFFDF6]">
                  <SafeImage
                    src={OFFICIAL_MEDIA.officialRatesSheet}
                    alt={OFFICIAL_MEDIA.officialRatesSheetAlt}
                    loading="lazy"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#344740]/75">
                  <strong>Official Setmore Rates Reference:</strong> Published cleaning durations and
                  hourly rates ({BOOKING_POLICY.galleryRatesNote})
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Customer Feedback Archive — Pale Mint (#E8F4EC) */}
      <section className="bg-[#E8F4EC] text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div
            data-scroll-reveal
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#344740]/15 items-end"
          >
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-widest uppercase text-[#258B83] mb-3">
                Verified Setmore Reviews · Sorted by Highest Rated
              </p>
              <div className="flex items-baseline gap-5 flex-wrap">
                <span className="font-display font-bold text-5xl md:text-6xl tabular-nums">
                  5.0
                </span>
                <h2 className="font-display font-bold text-2xl md:text-4xl tracking-tight">
                  84 Verified Reviews on Setmore
                </h2>
              </div>
              <p className="text-sm text-[#344740]/75 mt-2">
                {BOOKING_POLICY.onlineBookingStatus}
              </p>
            </div>

            {/* Clean Unboxed Rating Breakdown */}
            <div className="lg:col-span-5 space-y-2 text-xs font-semibold tabular-nums">
              {BUSINESS_INFO.reviewSummary.breakdown.map((row) => {
                const pct = Math.round((row.count / BUSINESS_INFO.reviewSummary.count) * 100);
                return (
                  <div key={row.stars} className="flex items-center gap-3">
                    <span className="w-10 text-right">{row.stars} ★</span>
                    <div className="flex-1 h-1.5 bg-[#344740]/12 overflow-hidden">
                      <div
                        className="h-full bg-[#258B83]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-[#344740]/75">{row.count}</span>
                  </div>
                );
              })}
              <div className="pt-2">
                <BorderlessCta
                  label="VERIFY ON SETMORE REVIEWS"
                  href={BUSINESS_INFO.setmoreReviewsUrl}
                  external
                  tone="teal"
                  className="text-xs"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14 pt-12">
            {displayedReviews.map((review) => (
              <blockquote key={review.id} data-scroll-reveal className="space-y-4">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#258B83]">
                  5.0 ★ · Verified {review.source} Review
                </p>
                <p className="text-[15px] md:text-base text-[#344740] leading-relaxed">
                  “{review.quote}”
                </p>
                <footer className="text-sm text-[#344740]/70 pt-2 border-t border-[#344740]/12">
                  <span className="font-semibold text-[#344740]">{review.author}</span> ·{' '}
                  {review.dateLabel}
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="pt-12 mt-12 border-t border-[#344740]/15 flex flex-wrap items-center justify-between gap-6">
            <BorderlessCta
              label={
                showAllReviews
                  ? 'SHOW TOP 6 HIGHEST RATED'
                  : `SHOW ALL ${VERIFIED_REVIEWS.length} FEATURED REVIEWS`
              }
              onClick={() => setShowAllReviews((prev) => !prev)}
              tone="dark"
            />
            <BorderlessCta
              label="READ ALL 84 REVIEWS ON SETMORE"
              href={BUSINESS_INFO.setmoreReviewsUrl}
              external
              tone="teal"
            />
          </div>
        </div>
      </section>

      {/* Service Coverage & CTA — Sky Mist (#EAF3F2) */}
      <section className="bg-[#EAF3F2] text-[#344740] py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div data-scroll-reveal className="max-w-2xl space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-[#258B83]">
              Where We Work
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
              Across Sooke, Langford, Victoria, and Sidney.
            </h2>
            <p className="text-base text-[#344740]/85 leading-relaxed">
              Based in Sooke, BC and travelling throughout Greater Victoria for one-time deep
              cleans, move-in/move-out cleans, and post-construction clean-ups.
            </p>
          </div>
          <div data-scroll-reveal className="flex flex-wrap gap-x-10 gap-y-4 shrink-0">
            <BorderlessCta
              label="REQUEST A WALKTHROUGH"
              href="/contact"
              onClick={() => onNavigate('/contact')}
              tone="teal"
            />
            <BorderlessCta
              label="EXPLORE SERVICES"
              href="/services"
              onClick={() => onNavigate('/services')}
              tone="dark"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
