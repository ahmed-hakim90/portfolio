import { useState } from "react";
import { profile } from "@/data/profile";
import type { Lang } from "@/data/home";

/**
 * Lead form. Nothing is posted to a server or a third-party inbox: the visitor picks
 * WhatsApp or email, and their own app opens with the message already written.
 */
const copy = {
  en: {
    intro:
      "Tell me about the business and what you need. Pick WhatsApp or email and your app opens with the message ready — you just press send.",
    name: "Your name",
    contact: "Phone or email",
    company: "Company / project (optional)",
    type: "What do you need?",
    types: ["Online store", "POS / ERP", "Operations system or app", "Company website", "Something else"],
    message: "Describe the project, who will use it, and what's not working today",
    viaWa: "Send on WhatsApp",
    viaMail: "Send by email",
    invalid: "Add your name, a way to reach you, and a few words about the project.",
    openedWa: "WhatsApp opened with your message. Press send there.",
    openedMail: "Your email app opened with the message. Press send there.",
    or: "Or reach me directly",
    copy: "copy",
    copied: "copied",
    subject: "New project",
    lines: { name: "Name", contact: "Contact", company: "Company", type: "Need" },
  },
  ar: {
    intro: "قول لي عن شغلك ووش تحتاج. اختر واتساب أو إيميل، ويفتح لك التطبيق والرسالة جاهزة، عليك بس ترسل.",
    name: "اسمك",
    contact: "رقم الجوال أو الإيميل",
    company: "الشركة / المشروع (اختياري)",
    type: "وش تحتاج؟",
    types: ["متجر إلكتروني", "نقاط بيع / ERP", "نظام تشغيل أو تطبيق", "موقع شركة", "شي ثاني"],
    message: "وصف المشروع، مين بيستخدمه، ووش المشكلة اليوم",
    viaWa: "أرسل على واتساب",
    viaMail: "أرسل بالإيميل",
    invalid: "اكتب اسمك، وطريقة نتواصل فيها، وكلمتين عن المشروع.",
    openedWa: "انفتح الواتساب والرسالة جاهزة. اضغط إرسال هناك.",
    openedMail: "انفتح تطبيق الإيميل والرسالة جاهزة. اضغط إرسال هناك.",
    or: "أو تواصل معي مباشرة",
    copy: "نسخ",
    copied: "تم النسخ",
    subject: "مشروع جديد",
    lines: { name: "الاسم", contact: "التواصل", company: "الشركة", type: "المطلوب" },
  },
} as const;

type Status = "idle" | "invalid" | "wa" | "mail";

export default function Contact({ lang = "en" }: { lang?: Lang }) {
  const t = copy[lang];
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  function send(e: React.MouseEvent<HTMLButtonElement>, via: "wa" | "mail") {
    const form = e.currentTarget.form;
    if (!form) return;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const name = get("name");
    const contact = get("contact");
    const company = get("company");
    const type = get("type");
    const message = get("message");
    if (!name || !contact || message.length < 10) {
      setStatus("invalid");
      return;
    }
    const header = [
      `${t.lines.name}: ${name}`,
      `${t.lines.contact}: ${contact}`,
      company && `${t.lines.company}: ${company}`,
      type && `${t.lines.type}: ${type}`,
    ].filter(Boolean);
    const body = `${header.join("\n")}\n\n${message}`;
    const text = encodeURIComponent(body);
    if (via === "wa") {
      window.open(`${profile.links.whatsapp}?text=${text}`, "_blank", "noopener");
    } else {
      const subject = encodeURIComponent(`${t.subject} — ${name}${company ? ` (${company})` : ""}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${text}`;
    }
    setStatus(via);
  }

  function copyEmail() {
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  const field =
    "w-full rounded-md bg-white/5 px-3 py-2.5 text-sm text-white/85 outline-none ring-amber-400/40 placeholder:text-white/30 focus:ring-1";
  const btn =
    "inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors duration-150";

  return (
    <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
      <form
        noValidate
        onSubmit={(e) => e.preventDefault()}
        className="space-y-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
      >
        <p className="text-[13px] leading-relaxed text-white/55">{t.intro}</p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <label className="block">
            <span className="sr-only">{t.name}</span>
            <input name="name" required autoComplete="name" placeholder={t.name} className={field} />
          </label>
          <label className="block">
            <span className="sr-only">{t.contact}</span>
            <input name="contact" required autoComplete="tel" placeholder={t.contact} className={field} />
          </label>
          <label className="block">
            <span className="sr-only">{t.company}</span>
            <input name="company" autoComplete="organization" placeholder={t.company} className={field} />
          </label>
          <label className="block">
            <span className="sr-only">{t.type}</span>
            <select name="type" defaultValue="" className={`${field} appearance-none`}>
              <option value="" disabled>
                {t.type}
              </option>
              {t.types.map((o) => (
                <option key={o} value={o} className="bg-neutral-900">
                  {o}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="block">
          <span className="sr-only">{t.message}</span>
          <textarea
            name="message"
            required
            minLength={10}
            rows={4}
            placeholder={t.message}
            className={`${field} resize-none`}
          />
        </label>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={(e) => send(e, "wa")} className={`${btn} bg-amber-400 text-black hover:bg-amber-300`}>
            {t.viaWa}
          </button>
          <button
            type="button"
            onClick={(e) => send(e, "mail")}
            className={`${btn} border border-white/15 text-white/85 hover:border-amber-400/40`}
          >
            {t.viaMail}
          </button>
        </div>
        <p role="status" aria-live="polite" className="min-h-[1rem] text-xs">
          {status === "invalid" && <span className="text-rose-300/90">{t.invalid}</span>}
          {status === "wa" && <span className="text-emerald-300/90">{t.openedWa}</span>}
          {status === "mail" && <span className="text-emerald-300/90">{t.openedMail}</span>}
        </p>
      </form>

      <div className="space-y-2 text-xs">
        <p className="text-[11px] text-white/35">{t.or}</p>
        <a
          href={profile.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 transition-colors duration-150 hover:border-amber-400/25"
        >
          <span className="text-white/75">WhatsApp</span>
          <span dir="ltr" className="text-white/40">{profile.phone}</span>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="flex min-h-[44px] w-full items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 transition-colors duration-150 hover:border-amber-400/25"
        >
          <span dir="ltr" className="text-white/75">{profile.email}</span>
          <span className="text-[10px] text-amber-400/70">{copied ? t.copied : t.copy}</span>
        </button>
        {(
          [
            ["LinkedIn", profile.links.linkedin],
            ["GitHub", profile.links.github],
            ["X", profile.links.x],
          ] as const
        ).map(([label, href]) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[40px] items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 transition-colors duration-150 hover:border-amber-400/25"
          >
            <span className="text-white/65">{label}</span>
            <span className="text-[10px] text-white/25">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
