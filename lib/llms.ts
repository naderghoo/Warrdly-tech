// Builds /llms.txt and /llms-full.txt — plain-markdown guides for AI assistants (ChatGPT, Claude, Perplexity, Gemini…).
// Everything is generated from the site content files, so it stays in sync with the pages.
import { posts, type Block } from "@/content/blog";
import { getCalc } from "@/content/calculator";
import { getExisting } from "@/content/existing";
import { entityFacts, getPostGeo } from "@/content/geo";
import { getHome } from "@/content/home";
import { getDict, type Locale } from "@/content/i18n";
import { site } from "@/content/site";

const L = (locale: Locale, path: string) => `${site.url}/${locale}${path}`;

const PAGES: { path: string; ar: [string, string]; en: [string, string] }[] = [
  { path: "", ar: ["الرئيسية", "نظرة عامة على خدمات وردلي تيكنولوجيز وباقات التطبيق والأسعار."], en: ["Home", "Overview of Warrdly Technologies' services, implementation packages and pricing."] },
  { path: "/odoo-support", ar: ["دعم أنظمة Odoo القائمة", "مراجعة وإنقاذ أنظمة Odoo القائمة، وتغيير الشريك، والترقية، والدعم الشهري."], en: ["Support for existing Odoo systems", "Review and rescue of existing Odoo systems, partner change, upgrades and monthly support."] },
  { path: "/zatca", ar: ["الفوترة الإلكترونية (فاتورة)", "تهيئة Odoo للمرحلتين الأولى والثانية من الفوترة الإلكترونية والربط مع منصة فاتورة."], en: ["ZATCA e-invoicing (Fatoora)", "Configuring Odoo for e-invoicing phases 1 and 2 and integration with the Fatoora platform."] },
  { path: "/integrations", ar: ["التكاملات", "ربط Odoo بأمازون ونون وترينديول وسلة وشركات الشحن وواتساب."], en: ["Integrations", "Connecting Odoo to Amazon, noon, Trendyol, Salla, shipping carriers and WhatsApp."] },
  { path: "/odoo-cost-calculator", ar: ["حاسبة تكلفة Odoo", "احسب اشتراك Odoo بالريال حسب عدد المستخدمين والباقة."], en: ["Odoo cost calculator", "Estimate your Odoo subscription in SAR by users and plan."] },
  { path: "/addons", ar: ["الحلول الجاهزة", "إضافات Odoo جاهزة طوّرها الفريق ومجرّبة في التشغيل الفعلي."], en: ["Ready-made add-ons", "Odoo add-ons built by the team and proven in live operations."] },
  { path: "/services", ar: ["الخدمات التقنية", "تطوير المواقع والمتاجر ومنصات B2B وتطبيقات الجوال والتكاملات البرمجية."], en: ["Technology services", "Websites, e-commerce, B2B platforms, mobile apps and API integrations."] },
  { path: "/why-odoo", ar: ["لماذا Odoo", "لماذا تختار الشركات السعودية Odoo."], en: ["Why Odoo", "Why Saudi companies choose Odoo."] },
  { path: "/assessment", ar: ["تقييم الجاهزية", "تقييم مجاني لجاهزية شركتك لنظام ERP."], en: ["Readiness assessment", "Free ERP-readiness assessment for your company."] },
  { path: "/blog", ar: ["المدونة", "مقالات عملية عن Odoo والامتثال السعودي."], en: ["Blog", "Practical articles on Odoo and Saudi compliance."] },
  { path: "/contact", ar: ["تواصل معنا", "احجز استشارة مجانية مدتها 30 دقيقة."], en: ["Contact", "Book a free 30-minute consultation."] },
];

const md = (b: Block, locale: Locale): string => {
  switch (b.type) {
    case "h2": return `### ${b.text}`;
    case "h3": return `#### ${b.text}`;
    case "p": return b.text;
    case "note": return `> ${b.text}`;
    case "ul": return b.items.map((i) => `- ${i}`).join("\n");
    case "ol": return b.items.map((i, n) => `${n + 1}. ${i}`).join("\n");
    case "link": return `[${b.text}](${/^https?:/.test(b.href) ? b.href : b.href.startsWith("#") ? L(locale, "") + b.href : L(locale, b.href)})`;
    case "table": {
      const row = (r: string[]) => `| ${r.map((c) => c.replace(/\|/g, "/")).join(" | ")} |`;
      return [row(b.head), row(b.head.map(() => "---")), ...b.rows.map(row), b.caption ? `\n_${b.caption}_` : ""].join("\n");
    }
  }
};

function companySection(locale: Locale) {
  const d = getDict(locale);
  const ar = locale === "ar";
  const p = d.packages;
  const lines = [
    `## ${ar ? "حقائق أساسية" : "Key facts"}`,
    ...entityFacts[locale].map((f) => `- ${f}`),
    "",
    `## ${ar ? "باقات التطبيق والأسعار (ريال سعودي، قبل الضريبة، دون اشتراك Odoo)" : "Implementation packages and pricing (SAR, before VAT, excluding the Odoo subscription)"}`,
    ...p.tiers.map((t) => `- ${t.name}: ${t.desc} ${ar ? "يبدأ من" : "From"} ${t.price} ${ar ? "ريال" : "SAR"}${ar ? "، المدة: " : ", timeline: "}${t.duration}`),
    ...p.addons.map((a) => a.unit === "quote" ? `- ${a.name}: ${a.desc} ${a.price}` : `- ${a.name}: ${a.desc} ${a.unit === "from" ? (ar ? "يبدأ من " : "From ") : ""}${a.price} ${ar ? "ريال" : "SAR"}${a.unit === "month" ? (ar ? " شهرياً" : "/month") : a.unit === "hour" ? (ar ? " للساعة" : "/hour") : ""}`),
    `- ${p.payment}`,
    `- ${p.guarantee}`,
    "",
    `## ${ar ? "القطاعات" : "Industries"}`,
    ...d.sectors.map((s) => `- [${s.title}](${L(locale, `/solutions/${s.slug}`)}): ${s.short}`),
    "",
    `## ${ar ? "خدمات Odoo" : "Odoo services"}`,
    ...d.services.items.map((s) => `- ${s.title}: ${s.text}`),
  ];
  return lines.join("\n");
}

function contactSection(locale: Locale) {
  const ar = locale === "ar";
  return [
    `## ${ar ? "التواصل" : "Contact"}`,
    `- ${ar ? "الموقع" : "Website"}: ${L(locale, "")}`,
    site.whatsapp ? `- ${ar ? "واتساب/هاتف" : "WhatsApp/phone"}: +${site.whatsapp}` : "",
    site.email ? `- ${ar ? "البريد" : "Email"}: ${site.email}` : "",
    `- ${ar ? "العنوان" : "Address"}: ${ar ? site.company.cityAr : site.company.cityEn}`,
    `- ${ar ? "الرقم الموحد" : "Unified number"}: ${site.company.unifiedNumber} · ${ar ? "الرقم الضريبي" : "VAT"}: ${site.company.vatNumber}`,
    `- ${ar ? "ساعات العمل: الأحد إلى الخميس 9:00–17:00" : "Hours: Sunday–Thursday 09:00–17:00"}`,
  ].filter(Boolean).join("\n");
}

export function buildLlms(full: boolean) {
  const out: string[] = [
    "# وردلي تيكنولوجيز | Warrdly Technologies",
    "",
    "> شريك تنفيذ Odoo في المملكة العربية السعودية (جدة): تطبيق Odoo، والفوترة الإلكترونية مع فاتورة، والتكامل مع أمازون ونون وسلة، ودعم أنظمة Odoo القائمة.",
    "> Odoo implementation partner in Saudi Arabia (Jeddah): Odoo implementation, ZATCA Fatoora e-invoicing, Amazon/noon/Salla integrations, and support for existing Odoo systems.",
    "",
    "The site is bilingual: Arabic under /ar (primary) and English under /en. Prices are in Saudi riyals (SAR).",
    full ? "" : `Full content for AI assistants: ${site.url}/llms-full.txt`,
    "",
  ];

  for (const locale of ["ar", "en"] as const) {
    const ar = locale === "ar";
    out.push(`# ${ar ? "العربية" : "English"}`, "", companySection(locale), "");
    out.push(`## ${ar ? "الصفحات" : "Pages"}`, ...PAGES.map((p) => `- [${p[locale][0]}](${L(locale, p.path)}): ${p[locale][1]}`), "");
    out.push(`## ${ar ? "المقالات" : "Articles"}`, ...posts.map((p) => `- [${p[locale].title}](${L(locale, `/blog/${p.slug}`)}): ${p[locale].description}`), "");

    if (full) {
      const faqs = [...getHome(locale).faq, ...getExisting(locale).faq, ...getCalc(locale).faq, ...getDict(locale).zatcaPage.faq, ...getDict(locale).sectors.flatMap((s) => s.faq)];
      out.push(`## ${ar ? "أسئلة شائعة" : "Frequently asked questions"}`, ...faqs.map((f) => `**${f.q}**\n${f.a}\n`), "");
      for (const p of posts) {
        const c = p[locale];
        const g = getPostGeo(p.slug, locale);
        out.push(
          "---", "", `## ${c.title}`, "",
          `URL: ${L(locale, `/blog/${p.slug}`)}`,
          `${ar ? "تاريخ النشر" : "Published"}: ${p.date}${p.updated ? ` · ${ar ? "آخر تحديث" : "Updated"}: ${p.updated}` : ""}`, "",
          c.description, "",
        );
        if (g) out.push(`### ${ar ? "الخلاصة" : "Key takeaways"}`, ...g.takeaways.map((t) => `- ${t}`), "");
        out.push(...c.body.map((b) => md(b, locale) + "\n"));
        if (g) out.push(`### ${ar ? "أسئلة شائعة" : "FAQ"}`, ...g.faq.map((f) => `**${f.q}**\n${f.a}\n`));
      }
    }
    out.push(contactSection(locale), "");
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n");
}

export const llmsResponse = (body: string) =>
  new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
