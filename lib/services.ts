export type Service = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  intro: string;
  icon: "search" | "target" | "layout" | "star" | "chat" | "share";
  deliverables: string[];
  outcomes: { label: string; detail: string }[];
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "dental-seo",
    name: "Dental SEO",
    short: "Own the map pack and page one for the treatments that pay.",
    headline: "Dental SEO that ranks you for implants, Invisalign and emergencies — not just your name.",
    intro:
      "Most practices rank for their own name and little else. We build treatment-level pages, fix technical issues, strengthen your Google Business Profile and earn local citations so you show up when high-intent patients search nearby.",
    icon: "search",
    deliverables: [
      "Technical SEO audit and Core Web Vitals fixes",
      "Google Business Profile optimization and weekly posts",
      "Treatment pages for implants, Invisalign, veneers, emergency and more",
      "Local citations and NAP consistency across 60+ directories",
      "Monthly content written by dental-literate writers",
      "Rank tracking by neighborhood grid, not just city",
    ],
    outcomes: [
      { label: "Map pack visibility", detail: "Tracked on a geo-grid around every location" },
      { label: "Treatment-level rankings", detail: "Keywords mapped to your most profitable procedures" },
      { label: "Organic new-patient calls", detail: "Tracked with call recording and attribution" },
    ],
    keywords: ["dental SEO", "dentist SEO", "local SEO for dentists"],
  },
  {
    slug: "google-ads-for-dentists",
    name: "Google Ads & PPC",
    short: "Paid search tuned for cost per booked patient, not clicks.",
    headline: "Google Ads for dentists, optimized for booked appointments — not vanity clicks.",
    intro:
      "We structure campaigns by treatment, write ads that pass Google's healthcare policies, and feed booked-appointment data back into bidding, so your budget goes toward patients who actually show up.",
    icon: "target",
    deliverables: [
      "Treatment-segmented Search and Performance Max campaigns",
      "Dedicated landing pages per offer",
      "Negative keyword hygiene to cut wasted spend",
      "Call tracking and offline conversion import",
      "Meta (Facebook/Instagram) ads for implants and aligners",
      "Weekly bid and budget management",
    ],
    outcomes: [
      { label: "Cost per booked patient", detail: "The one number we report first, every month" },
      { label: "Lead-to-booking rate", detail: "Measured with call recordings and form follow-up" },
      { label: "Wasted spend", detail: "Search-term audits every week" },
    ],
    keywords: ["Google Ads for dentists", "dental PPC", "dental advertising"],
  },
  {
    slug: "dental-website-design",
    name: "Dental Websites",
    short: "Fast, ADA-aware sites engineered to turn visitors into bookings.",
    headline: "Dental websites that load in under 2 seconds and are built to book.",
    intro:
      "Your website is your front desk at 11pm. We design custom, mobile-first sites with clear treatment pages, online booking, financing calls-to-action and accessibility built in — on a modern stack you own.",
    icon: "layout",
    deliverables: [
      "Custom design — no recycled templates",
      "Next.js build scoring 90+ on Google PageSpeed",
      "Online booking and financing integrations",
      "Schema markup for Dentist, MedicalProcedure and FAQ",
      "WCAG 2.1 AA accessibility checks",
      "Conversion tracking on every form and phone number",
    ],
    outcomes: [
      { label: "Load time", detail: "Under 2 seconds on mobile is the target" },
      { label: "Conversion rate", detail: "Visitor-to-lead tracked from day one" },
      { label: "Ownership", detail: "You own the domain, code and content" },
    ],
    keywords: ["dental website design", "dentist website", "dental web design"],
  },
  {
    slug: "reputation-management",
    name: "Reviews & Reputation",
    short: "More 5-star Google reviews, collected automatically and ethically.",
    headline: "Turn happy patients into a steady stream of Google reviews.",
    intro:
      "Reviews are the deciding factor for most new patients. We automate compliant review requests after appointments, monitor every platform, and help you respond without risking HIPAA issues.",
    icon: "star",
    deliverables: [
      "Automated post-visit review requests by SMS and email",
      "Review monitoring across Google, Yelp and Healthgrades",
      "HIPAA-conscious response templates",
      "Review widgets for your website",
      "Monthly sentiment report",
    ],
    outcomes: [
      { label: "Review velocity", detail: "New reviews per month, by location" },
      { label: "Average rating", detail: "Tracked on every platform" },
      { label: "Response time", detail: "Every review answered within 48 hours" },
    ],
    keywords: ["dental reputation management", "dentist reviews"],
  },
  {
    slug: "ai-patient-chat",
    name: "AI Patient Chat",
    short: "A 24/7 assistant that answers questions and captures appointments.",
    headline: "An AI front desk that never sleeps — and never forgets to ask for the booking.",
    intro:
      "Our AI chat assistant answers common questions about treatments, insurance and hours, then captures contact details and preferred times straight into your CRM. Clinical questions are always routed to your team.",
    icon: "chat",
    deliverables: [
      "Chat assistant trained on your services, hours and insurance",
      "After-hours lead capture with instant alerts",
      "CRM and practice-management handoff",
      "Guardrails: no diagnoses, no pricing promises",
      "Monthly conversation review and tuning",
    ],
    outcomes: [
      { label: "After-hours leads", detail: "Captured instead of lost" },
      { label: "Response time", detail: "Instant, 24/7" },
      { label: "Front-desk load", detail: "Fewer repetitive phone questions" },
    ],
    keywords: ["dental chatbot", "AI for dentists", "dental lead capture"],
  },
  {
    slug: "social-media-for-dentists",
    name: "Social & Content",
    short: "Content that builds trust before patients ever call.",
    headline: "Social media and video that make patients feel they know you already.",
    intro:
      "We plan, shoot-direct and publish content that showcases your team, technology and patient experience — with clear calls to book — on Instagram, Facebook, TikTok and YouTube.",
    icon: "share",
    deliverables: [
      "Monthly content calendar",
      "Short-form video scripts and editing",
      "Before/after posts with consent workflows",
      "Community management",
      "Retargeting audiences for paid campaigns",
    ],
    outcomes: [
      { label: "Engaged local audience", detail: "Followers within your service radius" },
      { label: "Profile-to-website clicks", detail: "Tracked monthly" },
      { label: "Retargeting pool", detail: "Warm audiences for ads" },
    ],
    keywords: ["social media for dentists", "dental content marketing"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
