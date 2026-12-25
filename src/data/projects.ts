import type { DomainId } from "./profile";

export type Project = {
  slug: string;
  name: string;
  blurb: string;
  description: string;
  featured: boolean;
  domains: DomainId[];
  company?: string;
  role?: string;
  link?: string;
  github?: string;
  favicon?: string;
  /** Opens a written case study at /projects/[slug]. */
  caseStudy?: boolean;
  stack: string[];
  metrics?: { label: string; value: string }[];
  /** Client-facing summary: the problem, what was built, and what changed. No invented numbers. */
  story?: { problem: string; solution: string; result: string };
  /** Screenshot shown on the home page case card. */
  cover?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    slug: "masar-valet",
    name: "Masar Valet",
    blurb: "Valet operations for operators, drivers, and guests",
    description:
      "Saudi valet platform for zones, tickets, and guest pickup. QR and NFC intake, signed vehicle photos, and payment, wallet, and Odoo paths that stay gated until each provider is activated.",
    featured: true,
    cover: { src: "/work/masar-valet/staff-desktop.jpg", alt: "Masar Valet staff workspace with a ticket ready for pickup" },
    story: {
      problem: "Valet teams tracked cars, spots, and payments across paper and chats, so the handoff and the amount due drifted apart.",
      solution: "One ticket that the guest, the valet, and the back office all follow: QR/NFC intake, zones and spots, signed car photos, and guarded payments.",
      result: "Operators see every car, its spot, and its state in one screen, and a payment can't be booked twice.",
    },
    domains: ["ops"],
    role: "Product engineering",
    link: "https://masarvalet.com/",
    favicon: "/work/masar-valet/mark.webp",
    caseStudy: true,
    stack: ["TanStack Start", "TypeScript", "Supabase", "Cloudflare Workers"],
  },
  {
    slug: "wardeya",
    name: "Wardeya",
    blurb: "Point of sale, cash drawer, and attendance for small shops",
    description:
      "Arabic-first product for small shops, on the phone: sales that keep working offline, a cash drawer counted at closing, stock, purchases, customer credit, and staff check-in inside the branch. The owner follows the shop from their own phone.",
    featured: true,
    cover: { src: "/work/wardeya/home.jpg", alt: "Wardeya home page showing the cashier screen on a phone" },
    story: {
      problem: "Small shops run the till, the stock book, and staff attendance separately, so an owner who is away can't tell what happened in the drawer.",
      solution: "One phone app: the cashier checks in inside the branch, opens the drawer, sells, and counts the cash at closing, while the owner follows from anywhere.",
      result: "Every shift closes with the expected cash, the counted cash, and the difference side by side.",
    },
    domains: ["commerce", "ops"],
    role: "Product, design, and engineering",
    link: "https://team-field-admin.vercel.app/ar",
    stack: ["Flutter", "Next.js", "Firebase", "TypeScript"],
  },
  {
    slug: "masar-wash",
    name: "Masar Wash",
    blurb: "Book a car wash and follow it from the lock screen",
    description:
      "Customer app for Masar car wash, Arabic first with English. Scan the location code, pick the service, time, and car, pay online or at the counter, and follow the order live.",
    featured: true,
    cover: { src: "/work/masar-wash/booking.jpg", alt: "Masar Wash app: home, service and time, and order tracking screens" },
    story: {
      problem: "A guest leaving a car for a wash has to queue, then keep asking whether it is ready.",
      solution: "A short booking flow by service, time, and car, with the slot held while the guest confirms, then live tracking in the app and on the lock screen.",
      result: "The guest sees one clear state at any moment: booked, in progress, washing, or ready.",
    },
    domains: ["ops"],
    role: "Product engineering",
    stack: ["Flutter", "Supabase", "TanStack Start"],
  },
  {
    slug: "shams-stores",
    name: "Shams Stores",
    blurb: "Photo and video gear, organized for a real purchase",
    description:
      "Egyptian WooCommerce store for cameras, lenses, and creator gear. Mount-based lens categories, tighter product cards, a mobile shell, and a checkout that keeps the phone field full width.",
    featured: true,
    cover: { src: "/work/shams-stores/lenses-by-mount.jpg", alt: "Shams Stores lens category organized by camera mount" },
    story: {
      problem: "A camera and lens catalog is hard to shop: buyers need to know what fits their camera before they buy.",
      solution: "Lens categories by mount, tighter product cards, a mobile shell, and a checkout where the phone number is easy to type and read.",
      result: "Shoppers reach the right lens faster and finish checkout on a phone without fighting the form.",
    },
    domains: ["commerce"],
    company: "Sokany",
    role: "E-commerce development",
    link: "https://shams-stores.com/",
    favicon: "/work/shams-stores/mark.png",
    caseStudy: true,
    stack: ["WordPress", "WooCommerce", "PHP", "CSS"],
  },
  {
    slug: "shams-orders",
    name: "Shams Orders",
    blurb: "One order desk for the store and its branches",
    description:
      "Arabic installable web app over WooCommerce. Management assigns each order to a branch, and the branch sees only its own orders, contacts the customer, updates the status, and prints the invoice.",
    featured: true,
    cover: { src: "/work/shams-orders/orders.jpg", alt: "Shams Orders list with status counts and branch assignment, shown with demo data" },
    story: {
      problem: "Online orders arrive in one place, but two branches fulfil them, and giving every branch the WordPress admin exposes more than it needs.",
      solution: "A separate order desk for phone and desktop: assign to a branch, call or message the customer, update the status, and print the invoice. WooCommerce stays the only source of data.",
      result: "Each branch works from its own list, and management sees who has every order.",
    },
    domains: ["ops", "commerce"],
    role: "Product engineering",
    stack: ["Next.js", "TypeScript", "WordPress", "WooCommerce"],
  },
  {
    slug: "haret-el-saada",
    name: "Haret El Saada",
    blurb: "Sokany appliances, shaped into a compact shop",
    description:
      "Egyptian WooCommerce store for Sokany kitchen, personal-care, and home appliances. Category shortcuts, tighter product cards, checkout styling, SEO pages, and mobile overflow fixes on the live theme.",
    featured: true,
    cover: { src: "/work/haret-el-saada/hero.webp", alt: "Haret El Saada storefront with Sokany appliance offers" },
    story: {
      problem: "A live appliance store with a long catalog felt crowded, and parts of it overflowed on phones.",
      solution: "Category shortcuts, compact product cards, checkout styling, SEO pages, and mobile overflow fixes on the running theme.",
      result: "A cleaner shop that's easier to browse on mobile, improved in place without rebuilding the store.",
    },
    domains: ["commerce"],
    role: "E-commerce development",
    link: "https://haretalsaada.com/",
    favicon: "/work/haret-el-saada/mark.jpg",
    caseStudy: true,
    stack: ["WordPress", "WooCommerce", "PHP", "CSS", "LiteSpeed Cache"],
  },
  {
    slug: "velora",
    name: "Velora",
    blurb: "Arabic-first POS and light ERP",
    description:
      "Multi-location point of sale for cafés, restaurants, and retail: sales, shifts, inventory, purchasing, recipes, loyalty, accounting, reports, online orders, and tenant administration.",
    featured: true,
    story: {
      problem: "Caf\u00e9s, restaurants, and shops run sales, stock, and shifts in separate tools, so owners never see the full picture.",
      solution: "An Arabic-first POS and light ERP: sales, shifts, inventory, purchasing, recipes, loyalty, accounting, and reports across branches.",
      result: "One system from the cashier to the owner's report, ready for multiple locations.",
    },
    domains: ["ops", "commerce"],
    role: "Frontend & Product Engineer",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    slug: "store-oms",
    name: "Store OMS",
    blurb: "Order desk for confirmation, warehouse, and returns",
    description:
      "Operations workspace for Sokany commerce: order confirmation, warehouse handoff, shipments, returns, roles, and analytics. It sits across WooCommerce, Bosta, WhatsApp, and Firebase.",
    featured: true,
    story: {
      problem: "Online orders bounced between WooCommerce, WhatsApp, the warehouse, and the shipping company, and returns got lost.",
      solution: "An order desk for confirmation, warehouse handoff, Bosta shipments, returns, roles, and analytics.",
      result: "The team works every order from one queue instead of chasing it across apps.",
    },
    domains: ["ops", "commerce"],
    company: "Sokany",
    role: "Frontend Engineer",
    stack: ["Next.js", "Firebase", "WooCommerce", "Bosta API"],
  },
  {
    slug: "sokany-store",
    name: "Sokany Store",
    blurb: "Arabic RTL headless storefront",
    description:
      "Production storefront for Sokany Elmaghraby. Next.js and the WooCommerce REST API, so the catalog stays in WooCommerce while the shop itself is a faster mobile-first experience.",
    featured: true,
    cover: { src: "/work/sokany-store/home.jpg", alt: "Sokany Store Arabic home page with offers and best sellers" },
    story: {
      problem: "The brand's WooCommerce shop was slow and not built for Arabic mobile shoppers.",
      solution: "A headless Next.js storefront on the WooCommerce API, RTL and mobile-first, while the catalog stays where the team already manages it.",
      result: "A faster storefront with no change to how the team runs products and orders.",
    },
    domains: ["commerce"],
    company: "Sokany",
    role: "Frontend Engineer",
    link: "https://sokany.vercel.app/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "WooCommerce"],
  },
  {
    slug: "hakimo-production",
    name: "HAKIMO Production System",
    blurb: "Manufacturing ERP for lines, reports, and cost",
    description:
      "Mobile-first Arabic system for production teams: lines, daily reports, dynamic permissions, cost and KPI dashboards, HR workflows, and approvals.",
    featured: true,
    story: {
      problem: "Factory lines reported output and costs on paper, so managers saw problems days late.",
      solution: "A mobile-first Arabic system for production lines, daily reports, permissions, cost and KPI dashboards, HR, and approvals.",
      result: "Supervisors report from the floor, and managers read cost and output on a dashboard.",
    },
    domains: ["industrial", "ops"],
    role: "Frontend & Product Engineer",
    link: "https://production-line.vercel.app/",
    stack: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
  },
  {
    slug: "souqna",
    name: "Souqna",
    blurb: "Local multi-vendor marketplace",
    description:
      "Arabic-first marketplace connecting customers, merchants, couriers, and operators. Catalog, stock, orders, wallets, and payouts stay isolated per merchant.",
    featured: true,
    domains: ["marketplace", "commerce"],
    role: "Frontend & Product Engineer",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    slug: "rentara",
    name: "Rentara",
    blurb: "Saudi rental operations",
    description:
      "Bilingual system for units, contracts, invoices, payments, debt aging, permissions, and a controlled Odoo sync. Imports preview before they commit.",
    featured: true,
    domains: ["ops"],
    role: "Frontend & Product Engineer",
    stack: ["Next.js", "TypeScript", "Supabase", "Odoo XML-RPC"],
  },
  {
    slug: "lin-studio",
    name: "Lin Studio",
    blurb: "Course booking and teacher operations",
    description:
      "Mobile-first bilingual platform for course discovery, guest booking, payment-proof review, demand, and teacher operations.",
    featured: false,
    domains: ["ops"],
    role: "Frontend & Product Engineer",
    stack: ["TanStack Start", "TypeScript", "Supabase", "React"],
  },
  {
    slug: "maghrabi-lista",
    name: "MAGHRABI LISTA",
    blurb: "Catalog workspace for product files",
    description:
      "Internal workspace that turns product files into searchable operational data, with exports and AI-assisted processing. Private catalogs stay out of the public write-up.",
    featured: false,
    domains: ["commerce", "ops"],
    role: "Frontend Engineer",
    stack: ["Next.js", "TypeScript", "Firebase", "AI SDK"],
  },
  {
    slug: "arkan-studio",
    name: "Arkan Studio",
    blurb: "Bilingual flagship for a systems studio",
    description:
      "Systems Atlas, interactive control rooms, a project builder, a Supabase CMS, a lead pipeline, a media library, and hardened public APIs.",
    featured: false,
    domains: ["ops"],
    role: "Frontend & Product Engineer",
    stack: ["Next.js", "TypeScript", "next-intl", "Supabase"],
  },
  {
    slug: "ois-machinery",
    name: "OIS Machinery",
    blurb: "Industrial B2B hub for machinery",
    description:
      "Catalog, auxiliary parts, services, and a company profile for turnkey industrial work, with WhatsApp and email as the lead path.",
    featured: false,
    domains: ["industrial"],
    link: "https://oismachinery.com",
    favicon: "https://oismachinery.com/favicon.ico",
    stack: ["React", "TypeScript", "TanStack Start"],
  },
  {
    slug: "cairo-quarantine",
    name: "Cairo Quarantine",
    blurb: "Traveler portal in Arabic, English, and Chinese",
    description:
      "Services, vaccines, offices, PDFs, and WhatsApp for the Cairo Quarantine Administration. RTL-aware Next.js interface.",
    featured: false,
    domains: ["health", "gov"],
    link: "https://cairo-quarantine-management.vercel.app/ar",
    stack: ["Next.js", "TypeScript", "Vercel"],
  },
  {
    slug: "egypt-vision-2030",
    name: "Egypt Vision 2030",
    blurb: "National narrative platform",
    description:
      "Arabic RTL platform for ministry comparisons, project pages, a gallery, and digital-transformation notes. The public demo URL is environment-gated.",
    featured: false,
    domains: ["gov"],
    stack: ["React", "TanStack Start", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "agriculture-2030",
    name: "Agriculture 2030",
    blurb: "Projects and initiatives for agriculture",
    description:
      "GovTech discovery for agriculture projects: filters, detail pages, and Vision 2030 indicators in an Arabic interface.",
    featured: false,
    domains: ["gov"],
    link: "https://zra3a-2030.hakim90.workers.dev/",
    stack: ["React", "TypeScript", "TanStack Start", "Tailwind CSS"],
  },
  {
    slug: "nile-health",
    name: "Nile Health",
    blurb: "Ministry health portal concept",
    description:
      "Arabic RTL portal concept with central search, digital services, national campaigns, and official health information.",
    featured: false,
    domains: ["health", "gov"],
    link: "https://nile-health-portal.hakim90.workers.dev/",
    stack: ["React", "TypeScript"],
  },
  {
    slug: "woocommerce-api",
    name: "WooCommerce API layer",
    blurb: "Stable catalog and order payloads",
    description:
      "Next.js API layer that steadies WooCommerce catalog and order data for Sokany Store and Store OMS.",
    featured: false,
    domains: ["commerce"],
    company: "Sokany",
    stack: ["Next.js", "WooCommerce", "REST APIs"],
  },
  {
    slug: "gem-countdown",
    name: "GEM Countdown",
    blurb: "Grand Egyptian Museum opening timer",
    description:
      "Bilingual countdown with custom motion and a responsive layout, delivered on a short timeline.",
    featured: false,
    domains: ["gov"],
    link: "https://ahmed-hakim90.github.io/timer.github.io/",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "hakimo-cv",
    name: "HAKIMO CV",
    blurb: "Arabic personal site",
    description: "Arabic RTL personal site and CV, with the public portfolio preview on Vercel.",
    featured: false,
    domains: ["ops"],
    stack: ["Next.js", "MDX", "Vercel"],
  },
  {
    slug: "khatwa",
    name: "Khatwa",
    blurb: "Early freelancer–client marketplace",
    description: "Client-delivery marketplace with Mada payments, from the Mostaql years.",
    featured: false,
    domains: ["marketplace"],
    link: "https://ahmed-hakim90.github.io/khatwa/",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    slug: "brief-for-business",
    name: "Brief for Business",
    blurb: "Early marketing landing",
    description: "Semantic HTML, Bootstrap, and custom CSS across breakpoints.",
    featured: false,
    domains: ["commerce"],
    link: "https://ahmed-hakim90.github.io/khalil.github.io/",
    stack: ["HTML", "CSS", "Bootstrap"],
  },
  {
    slug: "personal-site",
    name: "Personal Site",
    blurb: "First site shipped end to end",
    description: "A small personal site used to learn the DOM, layout, and finishing a release.",
    featured: false,
    domains: ["ops"],
    link: "https://ahmed-hakim90.github.io/Personal/",
    stack: ["HTML", "CSS", "JavaScript"],
  },
];

export const featured = projects.filter((p) => p.featured);
/** Projects told as client stories on the home page, in display order. */
export const spotlight = projects.filter((p) => p.story);
export const tools = projects.filter((p) => !p.featured);
