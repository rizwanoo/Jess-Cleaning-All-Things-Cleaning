import heroSunlitKitchen from '../assets/images/hero_sunlit_kitchen_1794749752797.jpg';
import editorialBathSanctuary from '../assets/images/editorial_bath_sanctuary_1794749752992.jpg';
import editorialMoveoutLiving from '../assets/images/editorial_moveout_living_1794749754348.jpg';
import editorialDetailsCounter from '../assets/images/editorial_details_counter_1794749754911.jpg';

export type PageRoute = '/' | '/services' | '/about' | '/contact';

export const BUSINESS_INFO = {
  name: 'Jess Cleaning',
  tagline: 'All Things Cleaning.',
  positioning: 'Independent residential cleaning service.',
  location: 'Sooke, British Columbia, Canada',
  phoneDisplay: '+1 250-858-0577',
  phoneHref: 'tel:+12508580577',
  email: 'jess.cleaning.srvs@gmail.com',
  emailHref: 'mailto:jess.cleaning.srvs@gmail.com',
  hours: 'Monday – Friday · 9:00 AM – 5:00 PM',
  hoursNote: 'Closed Saturday & Sunday',
  instagramUrl: 'https://www.instagram.com/jess.cleaning/',
  instagramHandle: '@jess.cleaning',
  facebookUrl: 'https://www.facebook.com/Jesscleaningsrvs/',
  setmoreUrl: 'https://jesscleaningservices.setmore.com/',
  setmoreReviewsUrl: 'https://jesscleaningservices.setmore.com/reviews',
  setmoreGalleryUrl: 'https://jesscleaningservices.setmore.com/gallery',
  aboutExact:
    'Jess cleaning is an independent cleaning service serving the greater Victoria area, Sooke and Sidney with all your cleaning needs; including deep clean, move in/out clean and general clean; get in touch today and book your walk-through!',
  reviewSummary: {
    rating: '5.0',
    count: 84,
    breakdown: [
      { stars: 5, count: 84 },
      { stars: 4, count: 0 },
      { stars: 3, count: 0 },
      { stars: 2, count: 0 },
      { stars: 1, count: 0 },
    ],
    label: 'Rated 5.0/5 from 84 Setmore reviews',
  },
  serviceAreas: [
    {
      name: 'Sooke',
      region: 'Home Base · Sooke, BC',
      coordinates: { lat: 48.3749, lng: -123.7276 },
      note: 'Primary base in Sooke, serving coastal homes, acreages, and town neighbourhoods.',
    },
    {
      name: 'Langford',
      region: 'West Shore · Langford, BC',
      coordinates: { lat: 48.4506, lng: -123.5059 },
      note: 'Serving Bear Mountain, Westhills, Happy Valley, and residential neighbourhoods across the West Shore.',
    },
    {
      name: 'Victoria',
      region: 'Greater Victoria · Victoria, BC',
      coordinates: { lat: 48.4284, lng: -123.3656 },
      note: 'Serving downtown condos, heritage character homes, Oak Bay, Saanich, and Greater Victoria residences.',
    },
    {
      name: 'Sidney',
      region: 'Saanich Peninsula · Sidney, BC',
      coordinates: { lat: 48.6506, lng: -123.3986 },
      note: 'Serving Sidney-by-the-Sea and surrounding Saanich Peninsula residential homes.',
    },
  ],
};

export const BOOKING_POLICY = {
  title: 'Our Booking Policy',
  walkthroughRequirement: 'Services are to be booked only after 30min walk-through.',
  weeklyPolicy: 'Not currently accepting weekly or biweekly clients at the moment.',
  currentFocus: 'Only accepting (bigger cleans like) Deep clean / Move out clean.',
  galleryRatesNote: 'Checkout the gallery for my rates.',
  onlineBookingStatus: "Online booking isn't available at the moment — Please contact us.",
  bullets: [
    'Services are to be booked only after 30min walk-through.',
    'Not currently accepting weekly or biweekly clients at the moment.',
    'Only accepting (bigger cleans like) Deep clean / Move out clean.',
    'Checkout the gallery for my rates.',
  ],
};

export interface ServiceOffering {
  number: string;
  id: string;
  title: string;
  contactServiceValue: string;
  rate: string;
  typicalDuration: string;
  availability: 'Available upon walkthrough' | 'Limited · Post deep clean';
  summary: string;
  description: string;
  scopeNotes: string[];
  policyNote?: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  bgClass: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    number: '01.',
    id: 'deep-cleaning',
    title: 'One-Time Deep Clean',
    contactServiceValue: 'One-Time Deep Clean ($65/hr)',
    rate: '$65 / hr per cleaner',
    typicalDuration: 'Approx. 6 hours (determined at walkthrough)',
    availability: 'Available upon walkthrough',
    summary: 'For larger, detailed residential cleaning projects from top to bottom.',
    description:
      'Need a full refresh? One-time deep cleans are designed for homes that need thorough, unhurried attention across kitchens, bathrooms, baseboards, fixtures, and high-touch living spaces—ideal before special events, hosting guests, or resetting your home.',
    scopeNotes: [
      'Kitchen deep clean: counters, backsplash, sink polishing, cabinet fronts, exterior appliances',
      'Washroom descaling: glass shower doors, tile grout detailing, fixtures, and full sanitisation',
      'Living spaces: baseboards, window sills, trim, thorough dusting, vacuuming, and floor mopping',
    ],
    image: editorialBathSanctuary,
    imageAlt: 'Bright contemporary coastal bathroom with spotless glass shower enclosure and stone vanity',
    imageCaption: 'Editorial interior reference — bathroom deep cleaning & glass clarity',
    bgClass: 'bg-[#FFFDF6]',
  },
  {
    number: '02.',
    id: 'move-in-out',
    title: 'Move-In & Move-Out Cleaning',
    contactServiceValue: 'Move-Out Cleaning ($75/hr)',
    rate: '$75 / hr per cleaner',
    typicalDuration: 'Minimum 6 hours',
    availability: 'Available upon walkthrough',
    summary: 'Detailed top-to-bottom cleaning when preparing to move into or leave a property.',
    description:
      'Moving is stressful enough without scrubbing inside every cupboard and drawer. Whether handing over keys at move-out or preparing a new home before arrival, Jess takes care of the heavy detail work after the home is cleared.',
    scopeNotes: [
      'Empty-home top-to-bottom reset across kitchens, bathrooms, closets, and laundry areas',
      'Baseboards, doors, light switches, sills, and hard-surface floor scrubbing and polishing',
      'Confirmed scope and walkthrough review prior to scheduling',
    ],
    policyNote:
      'All belongings and items must be out of your home before service can take place or the clean will be cancelled. Garbage disposal is the client’s responsibility. A 50% deposit is required 2 days before the move-in/move-out commencement date.',
    image: editorialMoveoutLiving,
    imageAlt: 'Sunlit empty Pacific Northwest living room with clean pale oak floors and evergreen forest views',
    imageCaption: 'Editorial interior reference — empty move-in / move-out ready residential space',
    bgClass: 'bg-[#E8F4EC]',
  },
  {
    number: '03.',
    id: 'post-construction',
    title: 'Post-Construction Clean-Up',
    contactServiceValue: 'Post-Construction Clean-Up ($75/hr)',
    rate: '$75 / hr per cleaner',
    typicalDuration: '4+ hours (two-pass clean recommended)',
    availability: 'Available upon walkthrough',
    summary: 'Fine dust removal and detail finishing for newly built or renovated spaces.',
    description:
      'As an independent solo cleaner, Jess personally oversees every detail of post-construction clean-ups—working alongside trusted local subcontractors on larger builds when needed so every surface, window, wall, and fixture is dust-free.',
    scopeNotes: [
      'Fine construction dust removal from walls, floors, interior windows, sills, and cabinetry',
      'Scrubbing light fixtures, wiping countertops, and sanitising restrooms',
      'Two-pass cleaning recommended: first pass clears bulk dust, second pass achieves a spotless finish',
    ],
    policyNote:
      'Large construction debris, off-cuts, and heavy building materials are not removed and should be cleared prior to walkthrough.',
    image: heroSunlitKitchen,
    imageAlt: 'Sunlit coastal kitchen with white quartz island and natural oak cabinetry',
    imageCaption: 'Editorial interior reference — newly finished kitchen cabinetry and stone surfaces',
    bgClass: 'bg-[#F5F2E9]',
  },
  {
    number: '04.',
    id: 'general-monthly',
    title: 'General & Monthly Touch-Up Cleans',
    contactServiceValue: 'Monthly Touch-Up Deep Clean ($55/hr post deep clean)',
    rate: '$55 / hr per cleaner',
    typicalDuration: '2–4 hours (confirmed at walkthrough)',
    availability: 'Limited · Post deep clean',
    summary: 'Focused maintenance for existing deep-clean homes and confirmed residential scopes.',
    description:
      'After an initial full deep clean ($65/hr per cleaner), eligible homes may arrange Monthly Touch-Up Deep Cleans ($55/hr per cleaner) or scope-confirmed Residential Cleans covering kitchen surfaces, appliance exteriors, washrooms, and floors.',
    scopeNotes: [
      'Kitchen surfaces, sinks, islands, and exterior appliance fronts',
      'Dusting living spaces, vacuuming, and mopping throughout',
      'Complete washroom cleaning (garbage disposal remains client’s responsibility)',
    ],
    policyNote:
      'Important booking update: Not currently accepting weekly or biweekly clients at the moment. General cleans are arranged strictly upon walkthrough confirmation and current availability.',
    image: editorialDetailsCounter,
    imageAlt: 'Spotless quartz kitchen counter with brass faucet, stainless sink, and folded linen towel in morning light',
    imageCaption: 'Editorial interior reference — detail-oriented kitchen counter & fixture finishing',
    bgClass: 'bg-[#EAF3F2]',
  },
];

export interface CustomerReview {
  id: string;
  author: string;
  rating: number;
  dateLabel: string;
  quote: string;
  source: 'Setmore';
}

export const VERIFIED_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-stacey',
    author: 'Stacey P',
    rating: 5,
    dateLabel: '3 months ago',
    quote:
      'Jess is by far the best! I am just so impressed with the way my home looks. She made my house look & feel brand new. I am so grateful for everything she has done. She is such a sweet, kind person who really cares about the work that she does. Very thoughtful and exceptional attention to detail. Thank you again for everything!!',
    source: 'Setmore',
  },
  {
    id: 'rev-wendy',
    author: 'Wendy Schissel',
    rating: 5,
    dateLabel: '4 months ago',
    quote:
      "Jess has been cleaning our house for over 2 years now and we could not ask for better service. She works so hard and pays such attention to detail! It's always such a treat to walk into the house when she has finished for the day!",
    source: 'Setmore',
  },
  {
    id: 'rev-hannah',
    author: 'Hannah and Val',
    rating: 5,
    dateLabel: '8 months ago',
    quote:
      'Jess did such an amazing job once again! This is the 3rd time we have hired her to clean our place. Thanks for your hard work! So nice to have a clean home while in recovery from surgery.',
    source: 'Setmore',
  },
  {
    id: 'rev-natalie',
    author: 'Natalie Bastone',
    rating: 5,
    dateLabel: '8 months ago',
    quote:
      'Jess & her team are true professionals! They do an incredible job making everything clean & sparkle. Would highly recommend you give them a try.',
    source: 'Setmore',
  },
  {
    id: 'rev-denise',
    author: 'Denise Fisher',
    rating: 5,
    dateLabel: '10 months ago',
    quote: 'Jess is an excellent cleaner. She’s very thorough and our house is spotless when she’s done.',
    source: 'Setmore',
  },
  {
    id: 'rev-norma',
    author: 'Norma Neeson',
    rating: 5,
    dateLabel: 'Last year',
    quote:
      'Beyond excellent. Too old now to deep clean but sweet Jess came and helped me out. Such a load off my shoulders.',
    source: 'Setmore',
  },
  {
    id: 'rev-rachael',
    author: 'Rachael MacPherson',
    rating: 5,
    dateLabel: 'Verified Setmore',
    quote:
      'Jesse is one amazing person and my place is always cleaned professionally. She is very sweet and professional. Very trustworthy.',
    source: 'Setmore',
  },
  {
    id: 'rev-jairus',
    author: 'Jairus Oyando',
    rating: 5,
    dateLabel: 'Verified Setmore',
    quote:
      'Jess Cleaning did an absolutely outstanding job. The service was professional, efficient, and the results were exceptional. The place is spotless and looks better than ever.',
    source: 'Setmore',
  },
];

export const OFFICIAL_MEDIA = {
  // Background-removed official logos extracted from Jess Cleaning's official artwork
  officialLogoInk: '/images/official/jess-logo-ink.png',
  officialLogoWhite: '/images/official/jess-logo-white.png',

  // Authentic assets downloaded directly from Jess Cleaning's official Setmore profile
  ownerPortrait: '/images/official/gallery_2.jpg',
  ownerPortraitAlt: 'Jessica of Jess Cleaning smiling inside a bright residential home',
  beforeAfterBathroom: '/images/official/gallery_1.jpg',
  beforeAfterBathroomAlt: 'Official Jess Cleaning before and after bathroom glass shower and toilet transformation',
  officialBanner: '/images/official/banner_honeybook.png',
  officialBannerAlt: 'Jess Cleaning Residential Cleaning Services official floral header graphic',
  officialLogoCard: '/images/official/jess_fb_avatar.jpg',
  officialLogoCardAlt: 'Jess Cleaning official logo and contact card from business profile',
  officialRatesSheet: '/images/official/gallery_3.png',
  officialRatesSheetAlt: 'Jess Cleaning Setmore services and hourly rate overview',

  // Editorial interior photography (distinct from Jess's own transformation photos)
  heroKitchen: heroSunlitKitchen,
  editorialBath: editorialBathSanctuary,
  editorialMoveout: editorialMoveoutLiving,
  editorialDetails: editorialDetailsCounter,
};
