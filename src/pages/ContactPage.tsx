import React, { useEffect, useRef, useState } from 'react';
import {
  BOOKING_POLICY,
  BUSINESS_INFO,
  OFFICIAL_MEDIA,
} from '../data/businessData';
import { BorderlessCta } from '../components/BorderlessCta';
import { SafeImage } from '../components/SafeImage';
import { ServiceAreaMap } from '../components/ServiceAreaMap';
import { useGsapReveal } from '../hooks/useGsapReveal';

interface WalkthroughFormState {
  name: string;
  phone: string;
  email: string;
  location: string;
  serviceType: string;
  propertySize: string;
  preferredDate: string;
  details: string;
  website: string; // honeypot
}

const SERVICE_OPTIONS = [
  'One-Time Deep Clean ($65/hr)',
  'Move-Out Cleaning ($75/hr)',
  'Move-In Cleaning ($75/hr)',
  'Post-Construction Clean-Up ($75/hr)',
  'Monthly Touch-Up Deep Clean ($55/hr post deep clean)',
  'General / Other Larger Clean (Scope Walkthrough)',
];

const LOCATION_OPTIONS = [
  'Sooke',
  'Victoria',
  'Langford',
  'Sidney',
  'Greater Victoria',
];

const INITIAL_FORM: WalkthroughFormState = {
  name: '',
  phone: '',
  email: '',
  location: 'Sooke',
  serviceType: SERVICE_OPTIONS[0],
  propertySize: '',
  preferredDate: '',
  details: '',
  website: '',
};

interface ContactPageProps {
  preselectedService?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ preselectedService }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef, 'contact');

  const [form, setForm] = useState<WalkthroughFormState>(() => ({
    ...INITIAL_FORM,
    serviceType:
      preselectedService && SERVICE_OPTIONS.includes(preselectedService)
        ? preselectedService
        : INITIAL_FORM.serviceType,
  }));
  const [csrfToken, setCsrfToken] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    requestId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setForm((prev) => ({ ...prev, serviceType: preselectedService }));
    }
  }, [preselectedService]);

  const loadCsrfToken = async () => {
    try {
      const res = await fetch('/api/csrf-token', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data?.token) setCsrfToken(data.token);
      }
    } catch {
      // Handled gracefully on submit if unavailable
    }
  };

  useEffect(() => {
    loadCsrfToken();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) errors.name = 'Please enter your full name.';
    if (!/^[+\d\s().-]{7,25}$/.test(form.phone.trim())) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.propertySize.trim().length < 2) {
      errors.propertySize = 'Please indicate your property size (e.g. 3-bed house).';
    }
    if (!form.preferredDate) {
      errors.preferredDate = 'Please choose a preferred walkthrough date.';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      let tokenToSend = csrfToken;
      if (!tokenToSend) {
        const tokRes = await fetch('/api/csrf-token', { cache: 'no-store' });
        if (tokRes.ok) {
          const tokData = await tokRes.json();
          tokenToSend = tokData.token || '';
          setCsrfToken(tokenToSend);
        }
      }

      const res = await fetch('/api/walkthrough-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': tokenToSend,
        },
        body: JSON.stringify({ ...form, csrfToken: tokenToSend }),
      });

      const data = await res.json();
      if (!res.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(data?.error || 'Could not send your walkthrough request. Please try again.');
        return;
      }

      setReceipt({
        requestId: data.requestId,
        message: data.message,
      });
      setForm(INITIAL_FORM);
      setFieldErrors({});
      loadCsrfToken();
    } catch {
      setServerError(
        'Network error while sending your request. Please call +1 250-858-0577 or email jess.cleaning.srvs@gmail.com.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <div ref={pageRef}>
      {/* Top Full-Bleed Photographic Header behind Transparent Navbar */}
      <section className="relative min-h-[64vh] w-full flex items-end overflow-hidden bg-[#344740]">
        <div data-hero-parallax className="absolute inset-0 -top-10 -bottom-10">
          <SafeImage
            src={OFFICIAL_MEDIA.editorialDetails}
            alt="Bright spotless quartz countertop and brass faucet in natural morning light"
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
            Contact &amp; Walkthrough Consultation
          </p>
          <h1
            data-hero-reveal
            className="font-display font-bold text-[clamp(2.35rem,5vw,4.35rem)] leading-[1.06] tracking-tight text-white max-w-3xl"
          >
            Request your complimentary 30-minute walkthrough.
          </h1>
          <p
            data-hero-reveal
            className="mt-5 text-lg text-[#FFFDF6]/90 max-w-2xl leading-relaxed"
          >
            {BOOKING_POLICY.onlineBookingStatus}
          </p>
        </div>
      </section>

      {/* Main Split Contact Info + Underline Walkthrough Request Form — Warm Ivory (#FFFDF6) */}
      <section className="bg-[#FFFDF6] text-[#344740] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left Column: Direct Contacts & Policy Transparency */}
          <div data-scroll-reveal className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-[#258B83] mb-3">
                Direct Contact
              </p>
              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
                {BUSINESS_INFO.name}
              </h2>
              <p className="mt-2 text-base text-[#344740]/80">
                {BUSINESS_INFO.location} · {BUSINESS_INFO.hours}
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-[#344740]/15">
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#344740]/60">
                  Phone (Call or Text)
                </p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-display text-2xl md:text-3xl font-bold text-[#344740] hover:text-[#258B83] transition-colors inline-block mt-1"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#344740]/60">
                  Email
                </p>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="text-lg font-semibold text-[#258B83] hover:text-[#344740] transition-colors inline-block mt-1 break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#344740]/60">
                  Areas Served
                </p>
                <p className="text-base text-[#344740] mt-1">
                  Sooke · Victoria · Langford · Sidney · Greater Victoria
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#344740]/15 space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#344740]/60">
                Official Profiles
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-2">
                <BorderlessCta
                  label="INSTAGRAM"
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
                <BorderlessCta
                  label="SETMORE PROFILE"
                  href={BUSINESS_INFO.setmoreUrl}
                  external
                  tone="teal"
                  className="text-sm"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-[#344740]/15 space-y-2 text-sm text-[#344740]/85 leading-relaxed">
              <p className="font-semibold text-[#344740]">{BOOKING_POLICY.title}</p>
              <ul className="space-y-1.5">
                {BOOKING_POLICY.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Minimal Underline-Style Walkthrough Request Form */}
          <div data-scroll-reveal className="lg:col-span-7">
            <div className="pb-6 border-b border-[#344740]/15 mb-8">
              <p className="text-xs font-bold tracking-widest uppercase text-[#258B83] mb-2">
                Walkthrough Request Form
              </p>
              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
                Tell Jess about your home &amp; cleaning project.
              </h2>
              <p className="mt-2 text-sm text-[#344740]/75">
                This submits a request for a free 30-minute walkthrough consultation rather than an
                instant confirmed cleaning booking.
              </p>
            </div>

            {receipt ? (
              <div className="py-8 border-t border-b border-[#258B83]/40 space-y-4">
                <p className="text-xs font-bold tracking-wider uppercase text-[#258B83]">
                  Walkthrough Request Received · Reference {receipt.requestId}
                </p>
                <h3 className="font-display font-bold text-2xl md:text-3xl text-[#344740]">
                  Thank you — Jess will follow up soon.
                </h3>
                <p className="text-base text-[#344740]/85 leading-relaxed max-w-2xl">
                  {receipt.message}
                </p>
                <div className="pt-2">
                  <BorderlessCta
                    label="SUBMIT ANOTHER INQUIRY"
                    onClick={() => setReceipt(null)}
                    tone="teal"
                  />
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                {serverError && (
                  <p role="alert" className="text-sm font-semibold text-[#9e3324] py-2 border-b border-[#9e3324]/40">
                    {serverError}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#344740]/75"
                    >
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      className="editorial-field"
                    />
                    {fieldErrors.name && (
                      <p className="text-xs text-[#9e3324] mt-1.5 font-medium">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#344740]/75"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 250-555-0199"
                      className="editorial-field"
                    />
                    {fieldErrors.phone && (
                      <p className="text-xs text-[#9e3324] mt-1.5 font-medium">{fieldErrors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#344740]/75"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="editorial-field"
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-[#9e3324] mt-1.5 font-medium">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#344740]/75"
                    >
                      Property Location *
                    </label>
                    <select
                      id="location"
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      className="editorial-field"
                    >
                      {LOCATION_OPTIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}, BC
                        </option>
                      ))}
                    </select>
                    {fieldErrors.location && (
                      <p className="text-xs text-[#9e3324] mt-1.5 font-medium">{fieldErrors.location}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="serviceType"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#344740]/75"
                    >
                      Type of Cleaning *
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      value={form.serviceType}
                      onChange={handleChange}
                      className="editorial-field"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.serviceType && (
                      <p className="text-xs text-[#9e3324] mt-1.5 font-medium">
                        {fieldErrors.serviceType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="propertySize"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#344740]/75"
                    >
                      Property Size *
                    </label>
                    <input
                      id="propertySize"
                      name="propertySize"
                      type="text"
                      required
                      value={form.propertySize}
                      onChange={handleChange}
                      placeholder="e.g. 3 bed / 2.5 bath house (~1,900 sq ft)"
                      className="editorial-field"
                    />
                    {fieldErrors.propertySize && (
                      <p className="text-xs text-[#9e3324] mt-1.5 font-medium">
                        {fieldErrors.propertySize}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#344740]/75"
                    >
                      Preferred Walkthrough Date *
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={todayIso}
                      required
                      value={form.preferredDate}
                      onChange={handleChange}
                      className="editorial-field"
                    />
                    {fieldErrors.preferredDate && (
                      <p className="text-xs text-[#9e3324] mt-1.5 font-medium">
                        {fieldErrors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div className="flex items-end pb-2 text-xs text-[#344740]/70">
                    Walkthrough consultations are scheduled Monday – Friday, 9:00 AM – 5:00 PM.
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="details"
                    className="block text-xs font-semibold tracking-wider uppercase text-[#344740]/75"
                  >
                    Additional Details
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    value={form.details}
                    onChange={handleChange}
                    placeholder="Share your target clean date, priority rooms, move-out status, or any notes for Jess…"
                    className="editorial-field resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-6">
                  <BorderlessCta
                    type="submit"
                    disabled={submitting}
                    label={submitting ? 'SENDING REQUEST…' : 'REQUEST 30-MINUTE WALKTHROUGH'}
                    tone="teal"
                    className="text-base"
                  />
                  <span className="text-xs text-[#344740]/65">
                    Weekly &amp; biweekly recurring spots are currently closed.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Google Map Band — Soft Cream (#F5F2E9) */}
      <section className="bg-[#F5F2E9] text-[#344740] py-20 md:py-24 px-6 md:px-12 border-t border-[#344740]/12">
        <div className="max-w-[1440px] mx-auto space-y-8">
          <div data-scroll-reveal className="max-w-2xl space-y-3">
            <p className="text-xs font-bold tracking-widest uppercase text-[#258B83]">
              Greater Victoria Service Area
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
              From Sooke across the West Shore, Victoria, and Sidney.
            </h2>
          </div>

          <ServiceAreaMap />
        </div>
      </section>
    </div>
  );
};
