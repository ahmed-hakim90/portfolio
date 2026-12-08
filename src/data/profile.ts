export const profile = {
  name: "Ahmed Abdulhakim",
  handle: "",
  github: "ahmed-hakim90",
  title: "Product Engineer",
  tagline:
    "I build operational products — commerce, SaaS, POS, ERP, and the workflows teams rely on every day.",
  location: "Cairo, Egypt",
  openTo: "Remote · selected products",
  email: "ahmedabdulhakim90@gmail.com",
  site: "portfolio-hakim90.vercel.app",
  summary: [
    "Cairo-based Frontend Engineer. I build complete operational products rather than isolated screens: commerce platforms, SaaS tools, point of sale, ERP, and internal workflows.",
    "The work starts with the people and the process. I turn unclear handoffs into responsive interfaces, connect them to real data and integrations, and take the critical journey through to release.",
    "I work remotely with Sokany on Shams Stores, and I keep building selected products such as Masar Valet and Velora. Arabic and English. Available for selected remote products and collaborations.",
  ],
  links: {
    github: "https://github.com/ahmed-hakim90",
    linkedin: "https://www.linkedin.com/in/ahmed-abdulhakim-sayed-471752174/",
    x: "https://x.com/ahmed_hakim900",
    whatsapp: "https://wa.me/201069005019",
    hinew: "https://hi.new/hakimo",
  },
} as const;

export type Track = "interface" | "commerce" | "systems" | "data" | "cloud" | "product";

export const tracks: { id: Track; label: string; blurb: string }[] = [
  { id: "interface", label: "Interfaces", blurb: "React, Next.js, RTL, design systems, mobile-first UI" },
  { id: "commerce", label: "Commerce", blurb: "WooCommerce, storefronts, catalogs, cross-sell" },
  { id: "systems", label: "Systems", blurb: "POS, ERP, OMS, valet, rental, and course operations" },
  { id: "data", label: "Data", blurb: "Supabase, Firebase, REST, WooCommerce, Odoo" },
  { id: "cloud", label: "Cloud", blurb: "Vercel, Cloudflare, release checks, CI" },
  { id: "product", label: "Product", blurb: "Roles, workflows, bilingual delivery, ownership" },
];

export const domains = [
  { id: "commerce", label: "Commerce", note: "Storefronts, WooCommerce, catalogs, cross-sell" },
  { id: "ops", label: "Operations", note: "POS, ERP, OMS, valet, rental, courses" },
  { id: "gov", label: "GovTech", note: "Arabic RTL public platforms and portals" },
  { id: "marketplace", label: "Marketplaces", note: "Multi-vendor commerce and local trade" },
  { id: "health", label: "Health", note: "Ministry and quarantine information portals" },
  { id: "industrial", label: "Industrial", note: "Manufacturing systems and B2B machinery" },
] as const;

export type DomainId = (typeof domains)[number]["id"];

/** Client-facing copy for the home page. Plain language, no invented numbers. */
export const pitch = {
  headline: "I turn the way your business really runs into software your team actually uses.",
  sub: "Online stores, point of sale, ERP, and internal tools — designed around your people and your process, built in Arabic and English, and taken all the way to launch.",
  primary: { label: "Talk on WhatsApp", href: profile.links.whatsapp },
  secondary: { label: "See the work", href: "#cases" },
};

export const services = [
  {
    id: "commerce",
    title: "Online stores that sell",
    body: "WooCommerce or a faster headless storefront: clear categories, product cards people can scan, and a checkout that works on a phone.",
    examples: ["Shams Stores", "Haret El Saada", "Sokany Store"],
  },
  {
    id: "pos",
    title: "POS & light ERP",
    body: "Sales, shifts, inventory, purchasing, and reports across branches — so the owner sees the whole business in one place.",
    examples: ["Velora", "HAKIMO Production"],
  },
  {
    id: "ops",
    title: "Operations systems",
    body: "Replace paper, spreadsheets, and WhatsApp threads with one workspace: orders, tickets, warehouse handoff, roles, and approvals.",
    examples: ["Masar Valet", "Store OMS", "Rentara"],
  },
  {
    id: "web",
    title: "Websites for companies & institutions",
    body: "Bilingual, RTL-first sites that explain what you do and turn visitors into leads through WhatsApp, forms, or email.",
    examples: ["OIS Machinery", "Cairo Quarantine"],
  },
] as const;

export const process = [
  { step: "Understand", body: "We map who uses the system, what they do every day, and where work gets lost today." },
  { step: "Design", body: "Screens for the critical journey first, in Arabic and English, checked on a phone before anything is built." },
  { step: "Build", body: "Real data, real integrations (WooCommerce, Odoo, payments, shipping), and a preview link you can try each week." },
  { step: "Launch & support", body: "Release, training notes for the team, and fixes after go-live while people settle in." },
] as const;

export const faq = [
  {
    q: "Do you work with businesses outside Egypt?",
    a: "Yes. I work remotely and have delivered for teams in Egypt and Saudi Arabia, in Arabic and English.",
  },
  {
    q: "Can you work on my existing WooCommerce store?",
    a: "Yes. Shams Stores and Haret El Saada were improvements to live stores: categories, product cards, checkout, SEO pages, and mobile fixes, without rebuilding from zero.",
  },
  {
    q: "What do you need from me to start?",
    a: "A short description of the business, who will use the system, and what is going wrong today. A 20-minute call is usually enough to propose a first step.",
  },
  {
    q: "Can it connect to the tools we already use?",
    a: "Often, yes. Past projects connect to WooCommerce, Odoo, Bosta, WhatsApp, Firebase, Supabase, and card payment providers.",
  },
] as const;
