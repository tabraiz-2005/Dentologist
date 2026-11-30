// Central brand + SEO config. Change values here and they flow through the whole site.
export const site = {
  name: "Dentologist",
  legalName: "Dentologist Marketing LLC",
  tagline: "Growth marketing built only for dental practices",
  description:
    "Dentologist is a dental-only digital marketing agency. We help US dental practices win more high-value patients with dental SEO, Google Ads, high-converting websites, reputation management and AI patient chat.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "growth@dentologist.com", // TODO: replace with your real inbox
  phone: "+1 (408) 555-0142", // TODO: replace with your real number (555 numbers are placeholders)
  address: {
    locality: "San Jose",
    region: "CA",
    country: "US",
  },
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL || "/free-audit",
  social: {
    linkedin: "https://www.linkedin.com/company/dentologist",
    instagram: "https://www.instagram.com/dentologist",
    youtube: "https://www.youtube.com/@dentologist",
  },
  keywords: [
    "dental marketing agency",
    "dental SEO",
    "dental marketing company",
    "Google Ads for dentists",
    "dental website design",
    "implant marketing",
    "Invisalign marketing",
    "dental practice growth",
    "dental marketing Silicon Valley",
    "dental marketing California",
  ],
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/#process" },
  { label: "Pricing", href: "/pricing" },
  { label: "Locations", href: "/locations" },
  { label: "About", href: "/about" },
];
