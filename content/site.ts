// =====================================================================
// إعدادات الموقع — عدّل هذا الملف فقط لتحديث بيانات التواصل والشركة
// Site settings — edit this file to update contact and company details
// =====================================================================

export const site = {
  /** الدومين النهائي للموقع */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tech.warrdly.com",

  /** مستوى الشراكة مع Odoo: "Ready" | "Silver" | "Gold" | "" (اتركه فارغاً لإخفائه) */
  partnerLevel: "",

  /** رقم واتساب بالصيغة الدولية بدون + أو مسافات، مثال: "9665XXXXXXXX". فارغ = يُخفى الزر */
  whatsapp: "966536663891",

  /** البريد الظاهر في الموقع. فارغ = يُخفى */
  email: "nader@warrdly.com",

  /** رمز إحصاءات Cloudflare (Web Analytics) — ليس سراً، يظهر في كود الصفحة. فارغ = معطّل */
  cfAnalyticsToken: "16d6891bfdb841d8b4be4e06e4126da6",
  // Microsoft Clarity (heatmaps + anonymised session recordings), project for tech.warrdly.com
  clarityId: "z9zesvghfp",

  /** معرّف Google Analytics 4 (يبدأ بـ G-). فارغ = معطّل. الأحداث المتتبعة: lead_submit, whatsapp_click, call_click, email_click */
  ga4Id: "" as string,
  /** Ad-platform pixels. Leave an ID empty to skip loading that platform. */
  pixels: {
    meta: "1917176372981771" as string, // Meta dataset "Warrdly Technologies - tech.warrdly.com"
    tiktok: "DCALOFBC77U7K0UGCDJ0" as string, // TikTok pixel "Warrdly Websites" (shared with warrdly.com)
    snap: "5793817a-897b-49f5-aa74-7ce68b800a3a" as string, // Snap pixel (shared with warrdly.com)
    linkedin: "11485241" as string, // LinkedIn Insight Tag partner ID (ad account 562501478)
    /** LinkedIn event-specific conversion IDs (Campaign Manager → Conversion tracking) */
    linkedinConversions: { lead: 33264761, contact: 33264769 } as { lead?: number; contact?: number },
    googleAds: "" as string, // e.g. AW-123456789
  },

  /** بوابة العملاء في Odoo (المشاريع والمهام والفواتير والتذاكر) */
  portalUrl: "https://warrdly.odoo.com/my",

  /** روابط الحسابات الرسمية (ملف Google التجاري، لينكدإن...) لمحركات البحث */
  sameAs: [
    "https://www.linkedin.com/company/warrdly-technologies",
    "https://www.facebook.com/profile.php?id=61597481841944",
  ] as string[],

  /** المحادثة المباشرة من Odoo (Live Chat). فارغ = معطّلة */
  odooLivechat: { url: "https://warrdly.odoo.com", channelId: 1 },

  /** رابط صفحة حجز المواعيد في Odoo (Appointments). فارغ = يُستخدم نموذج التواصل */
  appointmentUrl: "",

  company: {
    legalNameAr: "شركة وردلي تيكنولوجيز",
    legalNameEn: "Warrdly Technologies Company",
    unifiedNumber: "7054723023",
    vatNumber: "314884754400003",
    cityAr: "حي جامعة الملك عبدالعزيز، جدة 22252، المملكة العربية السعودية",
    cityEn: "King Abdulaziz University District, Jeddah 22252, Saudi Arabia",
  },

  marketplaceUrl: "https://warrdly.com",

  /**
   * أرقام الإنجازات في الصفحة الرئيسية.
   * القسم يُخفى تلقائياً ما دامت القائمة فارغة. مثال:
   * { value: "+25", ar: "مشروع Odoo منفّذ", en: "Odoo projects delivered" }
   */
  stats: [] as { value: string; ar: string; en: string }[],

  // أسعار الباقات وخدماتها الإضافية في content/ar.ts و content/en.ts (packages)
};
