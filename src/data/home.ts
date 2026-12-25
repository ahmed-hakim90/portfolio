import { profile } from "./profile";

/**
 * Client-facing home page copy, in English and Arabic (Gulf-friendly tone, since most
 * operations clients are in Saudi Arabia and the Gulf). Plain language, no invented numbers.
 */
export type Lang = "en" | "ar";

export const langs: Record<Lang, { label: string; dir: "ltr" | "rtl"; home: string }> = {
  en: { label: "English", dir: "ltr", home: "/" },
  ar: { label: "العربية", dir: "rtl", home: "/ar/" },
};

type Story = { problem: string; solution: string; result: string };

export const home = {
  en: {
    metaTitle: `${profile.name} — Product Engineer`,
    metaDescription:
      "Online stores, POS, ERP, and operations systems built around how your business really runs. Arabic and English, from first call to launch.",
    badge: "Taking new projects",
    currently: (c: string) => `Currently building with ${c}`,
    headline: "I turn the way your business really runs into software your team actually uses.",
    sub: "Online stores, point of sale, ERP, and internal tools — designed around your people and your process, built in Arabic and English, and taken all the way to launch.",
    ctaPrimary: "Talk on WhatsApp",
    ctaSecondary: "See the work",
    trust: { years: "years building products", projects: "projects shipped", markets: "markets", marketsV: "Egypt · KSA", languages: "languages" },
    servicesTitle: "What I can build for you",
    servicesNote: "Pick the one that sounds like your problem.",
    eg: "e.g.",
    services: [
      { title: "Online stores that sell", body: "WooCommerce or a faster headless storefront: clear categories, product cards people can scan, and a checkout that works on a phone.", examples: ["Shams Stores", "Haret El Saada", "Sokany Store"] },
      { title: "POS & light ERP", body: "Sales, shifts, inventory, purchasing, and reports across branches — so the owner sees the whole business in one place.", examples: ["Wardeya", "Velora", "HAKIMO Production"] },
      { title: "Operations systems & apps", body: "Replace paper, spreadsheets, and WhatsApp threads with one workspace and a mobile app: orders, tickets, handoffs, roles, and approvals.", examples: ["Masar Valet", "Masar Wash", "Shams Orders"] },
      { title: "Websites for companies & institutions", body: "Bilingual, RTL-first sites that explain what you do and turn visitors into leads through WhatsApp, forms, or email.", examples: ["OIS Machinery", "Cairo Quarantine"] },
    ],
    casesTitle: "Client work",
    casesNote: "The problem, what I built, and what changed.",
    allProjects: "All projects",
    rows: ["The problem", "What I built", "The result"],
    readCase: "Read the case study",
    visit: "Visit live site",
    processTitle: "How we'd work together",
    process: [
      { step: "Understand", body: "We map who uses the system, what they do every day, and where work gets lost today." },
      { step: "Design", body: "Screens for the critical journey first, in Arabic and English, checked on a phone before anything is built." },
      { step: "Build", body: "Real data, real integrations (WooCommerce, Odoo, payments, shipping), and a preview link you can try each week." },
      { step: "Launch & support", body: "Release, notes for the team, and fixes after go-live while people settle in." },
    ],
    faqTitle: "Questions clients ask",
    faq: [
      { q: "Do you work with businesses outside Egypt?", a: "Yes. I work remotely and have delivered for teams in Egypt and Saudi Arabia, in Arabic and English." },
      { q: "Can you work on my existing WooCommerce store?", a: "Yes. Shams Stores and Haret El Saada were improvements to live stores: categories, product cards, checkout, SEO pages, and mobile fixes, without rebuilding from zero." },
      { q: "What do you need from me to start?", a: "A short description of the business, who will use the system, and what is going wrong today. A 20-minute call is usually enough to propose a first step." },
      { q: "Can it connect to the tools we already use?", a: "Often, yes. Past projects connect to WooCommerce, Odoo, Bosta, WhatsApp, Firebase, Supabase, and card payment providers." },
    ],
    contactTitle: "Have a project in mind?",
    contactNote: "Tell me what's slowing your business down.",
    hiring: ["Hiring for a team? The ", "career page", " has the month-by-month map, live GitHub activity, and the stack behind every role."],
    stickyCta: "Start a project on WhatsApp",
    stories: {} as Record<string, Story>,
  },
  ar: {
    metaTitle: `${profile.name} — مطوّر منتجات وأنظمة`,
    metaDescription:
      "متاجر إلكترونية، نقاط بيع، أنظمة ERP وأنظمة تشغيل مبنية على طريقة شغلك الحقيقية. عربي وإنجليزي، من أول مكالمة لين الإطلاق.",
    badge: "متاح لمشاريع جديدة",
    currently: (c: string) => `أشتغل حاليًا مع ${c}`,
    headline: "أحوّل طريقة شغلك اليومية إلى نظام يرتاح له فريقك ويستخدمه فعلًا.",
    sub: "متاجر إلكترونية، نقاط بيع، ERP وأنظمة داخلية، مصممة على ناسك وطريقة شغلك، بالعربي والإنجليزي، وأتابعها معك لين تنطلق.",
    ctaPrimary: "كلّمني واتساب",
    ctaSecondary: "شوف أعمالي",
    trust: { years: "سنوات في بناء المنتجات", projects: "مشروع منفّذ", markets: "الأسواق", marketsV: "مصر · السعودية", languages: "اللغات" },
    servicesTitle: "وش أقدر أسوي لك؟",
    servicesNote: "اختر اللي يشبه مشكلتك.",
    eg: "مثل",
    services: [
      { title: "متجر إلكتروني يبيع", body: "ووكومرس أو واجهة أسرع: تصنيفات واضحة، كروت منتجات سهلة، ودفع مريح من الجوال.", examples: ["Shams Stores", "Haret El Saada", "Sokany Store"] },
      { title: "نقاط بيع و ERP خفيف", body: "مبيعات، ورديات، مخزون، مشتريات وتقارير لكل الفروع، عشان تشوف شغلك كله في مكان واحد.", examples: ["Wardeya", "Velora", "HAKIMO Production"] },
      { title: "أنظمة تشغيل وتطبيقات", body: "بدل الورق والإكسل ومحادثات الواتساب: مساحة عمل وتطبيق جوال للطلبات والتذاكر والتسليم والصلاحيات والموافقات.", examples: ["Masar Valet", "Masar Wash", "Shams Orders"] },
      { title: "مواقع للشركات والجهات", body: "مواقع بالعربي والإنجليزي توضح وش تقدم، وتحوّل الزائر لعميل عن طريق الواتساب أو النموذج أو الإيميل.", examples: ["OIS Machinery", "Cairo Quarantine"] },
    ],
    casesTitle: "أعمال للعملاء",
    casesNote: "المشكلة، وش سويت، ووش تغيّر.",
    allProjects: "كل المشاريع",
    rows: ["المشكلة", "وش سويت", "النتيجة"],
    readCase: "اقرأ دراسة الحالة",
    visit: "زور الموقع",
    processTitle: "كيف نشتغل مع بعض",
    process: [
      { step: "نفهم", body: "نحدد مين بيستخدم النظام، وش يسوي كل يوم، ووين يضيع الشغل اليوم." },
      { step: "نصمم", body: "نبدأ بشاشات المسار الأهم، بالعربي والإنجليزي، ونجربها على الجوال قبل ما نبني." },
      { step: "نبني", body: "بيانات حقيقية وربط حقيقي (ووكومرس، أودو، الدفع، الشحن)، ورابط تجربة تشوفه كل أسبوع." },
      { step: "نطلق ونتابع", body: "الإطلاق، شرح مختصر للفريق، وتعديلات بعد التشغيل لين يرتاح الكل." },
    ],
    faqTitle: "أسئلة يسألها العملاء",
    faq: [
      { q: "تشتغل مع شركات برا مصر؟", a: "أكيد. أشتغل عن بعد، وسلّمت مشاريع لفرق في مصر والسعودية بالعربي والإنجليزي." },
      { q: "تقدر تطوّر متجري الحالي على ووكومرس؟", a: "أكيد. Shams Stores وحارة السعادة كانت تطويرات على متاجر شغالة: تصنيفات، كروت منتجات، صفحة الدفع، صفحات SEO وإصلاحات الجوال، بدون ما نبني من الصفر." },
      { q: "وش تحتاج مني عشان نبدأ؟", a: "نبذة عن شغلك، مين بيستخدم النظام، ووش المشكلة اليوم. مكالمة ٢٠ دقيقة غالبًا تكفي عشان أقترح أول خطوة." },
      { q: "يتربط مع الأدوات اللي نستخدمها؟", a: "غالبًا نعم. مشاريع سابقة مربوطة مع ووكومرس، أودو، بوسطة، واتساب، Firebase، Supabase وبوابات دفع." },
    ],
    contactTitle: "عندك مشروع؟",
    contactNote: "قول لي وش اللي معطّل شغلك، ونشوف الحل سوا.",
    hiring: ["تبحث عن مطوّر لفريقك؟ ", "صفحة المسيرة", " فيها خريطة الشغل شهر بشهر، ونشاط GitHub، والتقنيات في كل دور."],
    stickyCta: "ابدأ مشروعك على واتساب",
    stories: {
      "masar-valet": { problem: "فرق الفاليه كانت تتابع السيارات والمواقف والدفع بين الورق والمحادثات، فيضيع التسليم ويختلف المبلغ.", solution: "تذكرة وحدة يتابعها الضيف والفاليه والإدارة: استلام بـ QR وNFC، مناطق ومواقف، صور موقّعة للسيارة، ودفع محمي.", result: "المشغّل يشوف كل سيارة وموقفها وحالتها في شاشة وحدة، والدفعة ما تنحسب مرتين." },
      wardeya: { problem: "المحلات الصغيرة تدير الكاشير ودفتر المخزون وحضور الموظفين كل واحد لحاله، وصاحب المحل ما يدري وش صار في الدرج وهو بعيد.", solution: "تطبيق واحد على الجوال: الكاشير يسجّل حضوره داخل الفرع، يفتح الدرج، يبيع، ويعدّ النقد عند الإقفال، والمالك يتابع من أي مكان.", result: "كل وردية تنتهي بالمتوقع والمعدود والفرق قدام المالك." },
      "masar-wash": { problem: "اللي يترك سيارته للغسيل ينتظر دوره، وبعدها يظل يسأل: خلصت؟", solution: "حجز قصير: الخدمة، الوقت، السيارة، والموعد محجوز لين يأكد، وبعدها متابعة مباشرة في التطبيق وعلى شاشة القفل.", result: "العميل يشوف حالة وحدة واضحة: تم الحجز، قيد المتابعة، قيد الغسيل، أو جاهزة." },
      "shams-stores": { problem: "متجر كاميرات وعدسات صعب التسوّق فيه: المشتري لازم يعرف وش يركب على كاميرته قبل ما يشتري.", solution: "تصنيف العدسات حسب الماونت، كروت منتجات أوضح، واجهة جوال، وصفحة دفع رقم الجوال فيها واضح وسهل.", result: "المشتري يوصل للعدسة الصح أسرع، ويكمّل الدفع من جواله بدون تعب." },
      "shams-orders": { problem: "طلبات المتجر توصل في مكان واحد وفرعين ينفذونها، وفتح لوحة ووردبريس لكل فرع يكشف أكثر من اللازم.", solution: "مكتب طلبات للجوال والكمبيوتر: توزيع على الفروع، تواصل مع العميل، تحديث الحالة وطباعة الفاتورة، وووكومرس يبقى مصدر البيانات الوحيد.", result: "كل فرع يشتغل على قائمته، والإدارة تعرف كل طلب عند مين." },
      "haret-el-saada": { problem: "متجر أجهزة شغّال بكتالوج كبير كان مزدحم، وبعض الأجزاء تطلع برا الشاشة في الجوال.", solution: "اختصارات للتصنيفات، كروت منتجات مرتبة، تنسيق صفحة الدفع، صفحات SEO وإصلاحات الجوال على نفس الثيم.", result: "متجر أنظف وأسهل في التصفح من الجوال، بدون إعادة بناء." },
      velora: { problem: "الكافيهات والمطاعم والمحلات تدير المبيعات والمخزون والورديات في أدوات متفرقة، والمالك ما يشوف الصورة كاملة.", solution: "نظام نقاط بيع و ERP خفيف عربي أولًا: مبيعات، ورديات، مخزون، مشتريات، وصفات، ولاء، محاسبة وتقارير لكل الفروع.", result: "نظام واحد من الكاشير لين تقرير المالك، جاهز لأكثر من فرع." },
      "store-oms": { problem: "الطلبات تتنقل بين ووكومرس والواتساب والمستودع وشركة الشحن، والمرتجعات تضيع.", solution: "مكتب طلبات للتأكيد، التسليم للمستودع، شحنات بوسطة، المرتجعات، الصلاحيات والتحليلات.", result: "الفريق يشتغل على كل طلب من قائمة وحدة بدل ما يدوّر عليه بين التطبيقات." },
      "sokany-store": { problem: "متجر الماركة على ووكومرس كان بطيء ومو مصمم للمتسوق العربي من الجوال.", solution: "واجهة Next.js مربوطة بووكومرس، عربية وللجوال أولًا، والكتالوج باقي مكانه عند الفريق.", result: "متجر أسرع بدون أي تغيير في طريقة إدارة المنتجات والطلبات." },
      "hakimo-production": { problem: "خطوط الإنتاج كانت تسجّل الإنتاج والتكلفة على الورق، فالمدير يكتشف المشاكل متأخر.", solution: "نظام عربي للجوال لخطوط الإنتاج، التقارير اليومية، الصلاحيات، لوحات التكلفة والأداء، الموارد البشرية والموافقات.", result: "المشرف يسجّل من أرض المصنع، والمدير يقرأ التكلفة والإنتاج من لوحة وحدة." },
    } as Record<string, Story>,
  },
} as const;

export type HomeCopy = (typeof home)[Lang];
