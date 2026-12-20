import CommandPalette from "./CommandPalette";
import { profile } from "@/data/profile";
import type { Lang } from "@/data/home";

const labels = {
  en: { home: "Home", work: "Work", career: "Career", cta: "Start a project", title: "Product Engineer", switchTo: "عربي", switchHref: "/ar/", switchLang: "ar" },
  ar: { home: "الرئيسية", work: "الأعمال", career: "المسيرة", cta: "ابدأ مشروعك", title: "مطوّر منتجات وأنظمة", switchTo: "EN", switchHref: "/", switchLang: "en" },
} as const;

export default function Nav({ path, lang = "en" }: { path: string; lang?: Lang }) {
  const t = labels[lang];
  const homeHref = lang === "ar" ? "/ar" : "/";
  const pages = [
    { href: homeHref, label: t.home },
    { href: "/projects", label: t.work },
    { href: "/work", label: t.career },
  ];
  const here = path.replace(/\/$/, "") || "/";
  return (
    <header className="flex flex-wrap items-center gap-3 border-b border-white/[0.07] pb-4">
      <a href={lang === "ar" ? "/ar/" : "/"} className="group flex items-center gap-2.5">
        <BrandMark />
        <span className="leading-tight">
          <span className="block text-sm font-semibold text-white/90">
            {profile.name}
            {profile.handle ? (
              <span className="font-normal text-white/30">
                {" "}
                aka <span className="text-amber-400/80">{profile.handle}</span>
              </span>
            ) : null}
          </span>
          <span className="block text-[11px] text-white/40">{t.title}</span>
        </span>
      </a>

      <nav className="ms-auto flex items-center gap-1" aria-label="Primary">
        {pages.map((p) => {
          const active = here === p.href || (p.href !== "/" && here.startsWith(`${p.href}/`));
          return (
            <a
              key={p.href}
              href={p.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors duration-150 ${
                active ? "bg-white/10 text-white/90" : "text-white/45 hover:bg-white/5 hover:text-white/80"
              }`}
            >
              {p.label}
            </a>
          );
        })}
        <a
          href={t.switchHref}
          hrefLang={t.switchLang}
          lang={t.switchLang}
          className="rounded-md px-2 py-1 text-[11px] font-medium text-white/55 transition-colors duration-150 hover:bg-white/5 hover:text-white/90"
        >
          {t.switchTo}
        </a>
        <CommandPalette />
        <a
          href={`${lang === "ar" ? "/ar/" : "/"}#contact`}
          className="ms-1 inline-flex min-h-[32px] items-center rounded-md bg-amber-400 px-3 text-[11px] font-semibold text-black transition-colors duration-150 hover:bg-amber-300 max-sm:hidden"
        >
          {t.cta}
        </a>
      </nav>
    </header>
  );
}

/** The "H" brand mark (same geometry as /brand/mark-light.svg). */
function BrandMark() {
  return (
    <span
      className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/[0.04] ring-1 ring-white/10 transition-shadow duration-200 group-hover:ring-amber-400/40"
      aria-hidden="true"
    >
      <svg viewBox="0 0 154 160" width="19" height="20" focusable="false">
        <rect x="45" y="63" width="64" height="41" fill="#E4572E" />
        <rect y="30" width="47" height="130" rx="4" fill="#F5F1EA" />
        <rect x="107" width="47" height="160" rx="4" fill="#F5F1EA" />
      </svg>
    </span>
  );
}
