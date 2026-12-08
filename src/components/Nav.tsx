import { useState } from "react";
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
        <Avatar />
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

/** GitHub's avatar CDN isn't reachable everywhere — fall back to an initial. */
function Avatar() {
  const [dead, setDead] = useState(false);
  const ring =
    "h-10 w-10 shrink-0 rounded-full ring-1 ring-white/10 transition-shadow duration-200 group-hover:ring-amber-400/40";

  if (dead)
    return (
      <span
        className={`${ring} grid place-items-center bg-amber-400/10 text-sm font-semibold text-amber-300`}
        aria-hidden="true"
      >
        {profile.name.slice(0, 1)}
      </span>
    );

  return (
    <img
      src={`https://github.com/${profile.github}.png`}
      alt=""
      width={40}
      height={40}
      onError={() => setDead(true)}
      ref={(el) => el?.complete && el.naturalWidth === 0 && setDead(true)}
      className={ring}
    />
  );
}
