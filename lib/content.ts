// Locations power the local-SEO landing pages at /locations/[slug].
export type Location = { slug: string; city: string; state: string; region: string; blurb: string };

export const locations: Location[] = [
  { slug: "san-jose", city: "San Jose", state: "CA", region: "Silicon Valley", blurb: "Silicon Valley patients research hard and compare fast. Practices here win on speed, reviews and a polished first impression." },
  { slug: "palo-alto", city: "Palo Alto", state: "CA", region: "Silicon Valley", blurb: "A premium, tech-savvy market where cosmetic and implant cases reward a sharp brand and frictionless online booking." },
  { slug: "san-francisco", city: "San Francisco", state: "CA", region: "Bay Area", blurb: "Dense competition block by block means map-pack rankings and review volume decide who gets the call." },
  { slug: "los-angeles", city: "Los Angeles", state: "CA", region: "Southern California", blurb: "One of the most competitive cosmetic dentistry markets in the country, where paid search costs punish weak landing pages." },
  { slug: "austin", city: "Austin", state: "TX", region: "Texas", blurb: "Fast population growth means new residents choosing a dentist every week, mostly from Google." },
  { slug: "dallas", city: "Dallas", state: "TX", region: "Texas", blurb: "Sprawling suburbs reward neighborhood-level SEO and tightly geo-targeted ads." },
  { slug: "miami", city: "Miami", state: "FL", region: "Florida", blurb: "A bilingual market where English and Spanish campaigns can double your reach." },
  { slug: "new-york", city: "New York", state: "NY", region: "Northeast", blurb: "High patient value and high ad costs — precise targeting and conversion rate are everything." },
  { slug: "chicago", city: "Chicago", state: "IL", region: "Midwest", blurb: "Neighborhood loyalty is strong; local content and reviews build it in your favor." },
  { slug: "seattle", city: "Seattle", state: "WA", region: "Pacific Northwest", blurb: "Tech-heavy patient base that expects online booking, transparency and fast answers." },
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);

export const faqs = [
  {
    q: "Do you only work with dental practices?",
    a: "Yes. Dentologist works exclusively with general dentists, specialists (implants, orthodontics, periodontics, endodontics) and DSOs. That focus means we already know your treatments, your patient journey, and the compliance rules around healthcare advertising.",
  },
  {
    q: "Do you offer exclusivity in my area?",
    a: "Yes. We partner with only one practice per service area for the same treatment focus, so we are never working against you.",
  },
  {
    q: "Are there long-term contracts?",
    a: "No. Our growth plans are month-to-month after an initial 90-day onboarding period. We keep clients by producing results, not by locking them in.",
  },
  {
    q: "How do you measure results?",
    a: "We report cost per booked patient, new-patient calls, form submissions and revenue influence where your practice software allows it. Every call is tracked and every lead is attributed to its source.",
  },
  {
    q: "Is your work HIPAA-conscious?",
    a: "Yes. We avoid collecting protected health information through marketing forms, use HIPAA-conscious review response templates, and sign a BAA where our services require access to patient data.",
  },
  {
    q: "How quickly will I see results?",
    a: "Paid search usually produces calls within the first 2–4 weeks. SEO compounds over time, with meaningful ranking movement typically in 3–6 months depending on competition.",
  },
  {
    q: "Do I own my website and ad accounts?",
    a: "Always. You own your domain, website code, Google Ads account, Google Business Profile and all content we create.",
  },
];

export const processSteps = [
  { n: "01", title: "Free growth audit", body: "We review your website, rankings, Google Business Profile, ads and competitors, then show you exactly where new patients are leaking." },
  { n: "02", title: "Strategy & market lock", body: "We build a 90-day plan around your most profitable treatments and lock your territory so no competitor nearby can hire us." },
  { n: "03", title: "Launch in 30 days", body: "Tracking, landing pages, campaigns and SEO foundations go live — with call tracking from day one." },
  { n: "04", title: "Optimize every week", body: "We tune bids, content and pages weekly, and meet monthly to review cost per booked patient and next moves." },
];

export const plans = [
  {
    name: "Launch",
    price: "1,950",
    blurb: "For single-location practices building a reliable new-patient pipeline.",
    features: [
      "Local SEO + Google Business Profile",
      "Google Ads management (up to $5k spend)",
      "Call tracking & monthly reporting",
      "Automated review requests",
      "Quarterly strategy call",
    ],
    cta: "Start with Launch",
    featured: false,
  },
  {
    name: "Growth",
    price: "3,950",
    blurb: "For practices ready to scale implants, aligners and cosmetic cases.",
    features: [
      "Everything in Launch",
      "Treatment landing pages (4/quarter)",
      "Google + Meta ads (up to $15k spend)",
      "AI patient chat assistant",
      "Monthly content & social",
      "Monthly strategy call",
    ],
    cta: "Choose Growth",
    featured: true,
  },
  {
    name: "Dominate",
    price: "Custom",
    blurb: "For multi-location groups and DSOs that want to own their market.",
    features: [
      "Everything in Growth",
      "Multi-location SEO & reporting",
      "Unlimited landing pages",
      "Custom website build",
      "Dedicated growth strategist",
      "Weekly performance calls",
    ],
    cta: "Talk to us",
    featured: false,
  },
];
