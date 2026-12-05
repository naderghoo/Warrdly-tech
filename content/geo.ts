// =====================================================================
// GEO — تحسين الظهور في محركات الذكاء الاصطناعي (ChatGPT، Perplexity، Gemini، Google AI Overviews، Copilot)
// لكل مقال: «الخلاصة» (إجابة مباشرة في أعلى المقال) و«أسئلة شائعة» قصيرة.
// محركات الذكاء الاصطناعي تقتبس الجمل القصيرة الواضحة المكتفية بذاتها، فاكتب كل نقطة بحيث تُفهم وحدها.
// GEO: per-article key takeaways (answer-first) and a short FAQ, plus the entity facts used by /llms.txt
// =====================================================================

export type QA = { q: string; a: string };
export type PostGeo = { takeaways: string[]; faq: QA[] };

export const geoUi = {
  ar: { takeaways: "الخلاصة", faq: "أسئلة شائعة عن هذا الموضوع", updated: "آخر تحديث" },
  en: { takeaways: "Key takeaways", faq: "Frequently asked questions", updated: "Last updated" },
};

export const postGeo: Record<string, { ar: PostGeo; en: PostGeo }> = {
  "odoo-zatca-fatoora-integration": {
    ar: {
      takeaways: [
        "المرحلة الثانية من الفوترة الإلكترونية تعني أن يرسل Odoo الفواتير إلى منصة فاتورة مباشرة، وتُطبّق على موجات تُبلَّغ بها كل منشأة مسبقاً.",
        "Odoo يتضمن توطيناً سعودياً يدعم الربط مع فاتورة، لكن نجاح الربط يعتمد على اكتمال بيانات الشركة والعملاء.",
        "الفاتورة القياسية (B2B) تُعتمد من المنصة قبل مشاركتها، والمبسطة (B2C) تُبلَّغ بها المنصة بعد إصدارها.",
        "أغلب الفواتير المرفوضة سببها عنوان وطني أو رقم ضريبي ناقص للعميل، لذلك تُنظَّف البيانات قبل الربط لا بعده.",
      ],
      faq: [
        { q: "هل يدعم Odoo الربط مع منصة فاتورة؟", a: "نعم. يتضمن Odoo توطيناً سعودياً يدعم المرحلة الثانية من الفوترة الإلكترونية للفواتير ونقاط البيع، ويُربط بالمنصة عبر رمز تحقق (OTP) من بوابة فاتورة ثم يُختبر في بيئة المحاكاة قبل الإنتاج." },
        { q: "ما أشهر أسباب رفض الفواتير في منصة فاتورة؟", a: "عنوان وطني ناقص للشركة أو العميل، ورقم ضريبي غير صحيح (الرقم الضريبي السعودي 15 رقماً)، وتعديل فاتورة بعد إرسالها بدل إصدار إشعار دائن مرتبط بها." },
        { q: "متى أبدأ تجهيز Odoo لموجة الربط؟", a: "قبل موعد الموجة بوقت كافٍ. الربط نفسه قصير، لكن استكمال بيانات الشركة والعملاء واختبار الفواتير في بيئة المحاكاة هو ما يأخذ الوقت." },
      ],
    },
    en: {
      takeaways: [
        "Phase 2 of e-invoicing means Odoo sends invoices directly to ZATCA's Fatoora platform; it rolls out in waves and each business is notified of its wave in advance.",
        "Odoo's Saudi localisation supports Fatoora integration, but success depends on complete company and customer data.",
        "Standard (B2B) tax invoices are cleared by the platform before sharing; simplified (B2C) invoices are reported after issue.",
        "Most rejected invoices come from a missing national address or wrong VAT number, so clean customer data before connecting, not after.",
      ],
      faq: [
        { q: "Does Odoo support integration with ZATCA Fatoora?", a: "Yes. Odoo's Saudi localisation supports Phase 2 e-invoicing for invoices and point of sale. It is connected with a one-time OTP from the Fatoora portal and tested in the simulation environment before production." },
        { q: "What are the most common reasons Fatoora rejects invoices?", a: "An incomplete national address for the company or customer, an invalid VAT number (Saudi VAT numbers have 15 digits), and editing an invoice after it was sent instead of issuing a linked credit note." },
        { q: "When should we start preparing Odoo for our integration wave?", a: "Well before the wave date. The connection itself is quick; completing company and customer data and testing invoices in simulation is what takes time." },
      ],
    },
  },
  "odoo-amazon-noon-integration": {
    ar: {
      takeaways: [
        "ربط أمازون ونون بـ Odoo يجعل المخزون والأسعار والطلبات تُدار من نظام واحد بدل الإدخال اليدوي.",
        "يُطابَق كل منتج على المنصة مع صنف Odoo مرة واحدة، ثم يرسل Odoo الكمية المتاحة والأسعار لكل منصة تلقائياً.",
        "مخزون FBA في أمازون وFBN في نون يُفصل في مستودع مستقل داخل Odoo لمعرفة ما لديك وما لدى المنصة.",
        "يحين وقت الربط إذا كنت تبيع على أكثر من قناة أو تُدخل أكثر من 20 طلباً يومياً يدوياً.",
      ],
      faq: [
        { q: "هل يمكن ربط أمازون ونون مع Odoo؟", a: "نعم. تقدم وردلي تيكنولوجيز تكاملات لـ Odoo مع أمازون ونون وترينديول وسلة، تزامن المنتجات والمخزون والأسعار وتستورد الطلبات كأوامر بيع وتحدّث حالة الشحن والمرتجعات." },
        { q: "كيف يتعامل Odoo مع مخزون FBA وFBN؟", a: "يُفصل مخزون مستودعات المنصة في مستودع مستقل في Odoo، وتُسجَّل الشحنات المرسلة إليها كتحويلات، فتعرف بدقة ما في مستودعك وما لدى المنصة." },
        { q: "بأي منصة أبدأ الربط؟", a: "ابدأ بمنصة واحدة ووحّد رموز الأصناف قبل الربط، ثم أضف المنصة الثانية بعد استقرار الأولى." },
      ],
    },
    en: {
      takeaways: [
        "Connecting Amazon and noon to Odoo manages stock, prices and orders from one system instead of manual entry.",
        "Each marketplace listing is matched to an Odoo product once; Odoo then pushes available stock and prices to each channel automatically.",
        "Amazon FBA and noon FBN stock is kept in a separate Odoo warehouse, so you know what is with you and what is with the platform.",
        "It is time to integrate if you sell on more than one channel or key in more than 20 orders a day by hand.",
      ],
      faq: [
        { q: "Can Amazon and noon be connected to Odoo?", a: "Yes. Warrdly Technologies provides Odoo integrations with Amazon, noon, Trendyol and Salla that sync products, stock and prices, import orders as sales orders and update shipping and returns." },
        { q: "How does Odoo handle FBA and FBN stock?", a: "Platform-held stock is kept in its own Odoo warehouse and shipments to it are recorded as transfers, so you always know exactly what is in your warehouse and what the platform holds." },
        { q: "Which marketplace should we connect first?", a: "Start with one platform and unify your SKUs before connecting, then add the second once the first is stable." },
      ],
    },
  },
  "choosing-erp-for-distribution-saudi": {
    ar: {
      takeaways: [
        "شركات التوزيع في السعودية تحتاج من نظام ERP: الربط مع فاتورة، وقوائم أسعار لكل عميل، وتواريخ صلاحية، وتطبيق للمناديب، وحدود ائتمان.",
        "اطلب من المزود عرضاً على بياناتك الحقيقية: أصنافك وعملاؤك وقائمة أسعارك، لا بيانات تجريبية.",
        "أي نظام ERP، ومنه Odoo، ينجح أو يفشل بحسب جودة التطبيق وفهم الشريك لطريقة عمل التوزيع.",
      ],
      faq: [
        { q: "ما أهم ما يجب أن يدعمه نظام ERP لشركة توزيع سعودية؟", a: "المرحلة الثانية من الفوترة الإلكترونية، والواجهة العربية، وقوائم أسعار لكل عميل وخصومات الكمية، والمستودعات المتعددة وتواريخ الصلاحية، وتطبيق جوال للمناديب، ومنع البيع الآجل عند تجاوز حد الائتمان." },
        { q: "لماذا يختار كثير من الموزعين Odoo؟", a: "لأنه يجمع المبيعات والمخزون والمشتريات والمحاسبة في قاعدة بيانات واحدة، وتبدأ بالتطبيقات التي تحتاجها، ويُحتسب الترخيص حسب عدد المستخدمين." },
        { q: "كيف أقارن بين عروض أنظمة ERP؟", a: "اطرح الأسئلة نفسها على كل مزود، واطلب عرضاً على بياناتك الحقيقية، وقارن التكلفة الكاملة: الترخيص والتطبيق والدعم بعد الإطلاق." },
      ],
    },
    en: {
      takeaways: [
        "Saudi distributors need an ERP with Fatoora integration, per-customer price lists, expiry dates, a sales-rep app and credit limits.",
        "Ask every vendor for a demo on your real data: your items, customers and price list, not demo data.",
        "Any ERP, Odoo included, succeeds or fails on implementation quality and the partner's understanding of distribution.",
      ],
      faq: [
        { q: "What must an ERP support for a Saudi distribution company?", a: "Phase 2 e-invoicing, an Arabic interface, per-customer price lists and volume discounts, multiple warehouses with expiry dates, a mobile app for sales reps, and blocking credit sales over the credit limit." },
        { q: "Why do many distributors choose Odoo?", a: "It combines sales, inventory, purchasing and accounting in one database, you start with only the apps you need, and licensing is per user." },
        { q: "How should we compare ERP proposals?", a: "Ask every vendor the same questions, request a demo on your real data, and compare the full cost: licence, implementation and post-launch support." },
      ],
    },
  },
  "odoo-cost-saudi-arabia": {
    ar: {
      takeaways: [
        "تكلفة Odoo في السعودية ثلاثة بنود منفصلة: اشتراك Odoo، وتكلفة التطبيق لدى الشريك، والدعم بعد الإطلاق.",
        "حسب أسعار Odoo الرسمية للسعودية (مراجعة 23 نوفمبر 2026): Standard بـ 13.50 دولاراً (≈ 50.6 ريال) للمستخدم شهرياً في السنة الأولى، وCustom بـ 25.50 دولاراً (≈ 95.6 ريال)، ويرتفع السعر عند التجديد إلى 16.90 و32.00 دولاراً.",
        "مثال: 10 مستخدمين على Custom ≈ 11,475 ريالاً في السنة الأولى، ونحو 14,400 ريال سنوياً بعد التجديد، قبل ضريبة القيمة المضافة.",
        "باقات التطبيق لدى وردلي تيكنولوجيز تبدأ من 9,900 ريال (انطلاقة) و24,900 ريال (نمو) و60,000 ريال (مؤسسات)، بسعر ثابت ونطاق مكتوب.",
      ],
      faq: [
        { q: "كم سعر اشتراك Odoo للمستخدم في السعودية؟", a: "باقة Standard بـ 13.50 دولاراً للمستخدم شهرياً بالدفع السنوي في السنة الأولى و16.90 دولاراً بعد التجديد، وباقة Custom بـ 25.50 دولاراً ثم 32.00 دولاراً، وفق صفحة أسعار Odoo الرسمية للسعودية كما رُوجعت في 23 نوفمبر 2026." },
        { q: "ما الفرق بين باقة Standard وCustom في Odoo؟", a: "Standard تكفي للمبيعات والمخزون والمحاسبة ونقاط البيع القياسية على Odoo Online. Custom تضيف الاستوديو وتعدد الشركات والواجهة البرمجية (API) والوحدات المخصصة مثل ربط أمازون ونون وسلة، والاستضافة على Odoo.sh أو خادم خاص." },
        { q: "كم تكلفة تطبيق Odoo لدى الشريك؟", a: "لا يوجد سعر ثابت عام، فهي تعتمد على عدد التطبيقات والفروع والتكاملات وترحيل البيانات. لدى وردلي تيكنولوجيز تبدأ الباقات من 9,900 ريال لمنشأة صغيرة حتى 5 مستخدمين، قبل ضريبة القيمة المضافة ودون اشتراك Odoo." },
        { q: "هل أحتاج برنامجاً مدفوعاً لربط Odoo بمنصة فاتورة؟", a: "لا. التوطين السعودي في Odoo يدعم الربط مع فاتورة بوحدات جاهزة، وما تدفع مقابله هو عمل التهيئة واستكمال البيانات والاختبار." },
      ],
    },
    en: {
      takeaways: [
        "Odoo's cost in Saudi Arabia is three separate items: the Odoo subscription, the partner's implementation, and post-launch support.",
        "Per Odoo's official Saudi pricing (checked 23 November 2026): Standard is USD 13.50 (≈ SAR 50.6) per user/month in year one and Custom USD 25.50 (≈ SAR 95.6), rising at renewal to USD 16.90 and USD 32.00.",
        "Example: 10 users on Custom ≈ SAR 11,475 in year one and about SAR 14,400 a year after renewal, before VAT.",
        "Warrdly Technologies' fixed-price implementation packages start at SAR 9,900 (Starter), SAR 24,900 (Growth) and SAR 60,000 (Enterprise).",
      ],
      faq: [
        { q: "How much is an Odoo subscription per user in Saudi Arabia?", a: "Standard is USD 13.50 per user/month billed annually in year one and USD 16.90 after renewal; Custom is USD 25.50, then USD 32.00, per Odoo's official Saudi pricing page as checked on 23 November 2026." },
        { q: "What is the difference between Odoo Standard and Custom?", a: "Standard covers standard sales, inventory, accounting and POS on Odoo Online. Custom adds Studio, multi-company, the external API and custom modules such as Amazon, noon and Salla connectors, plus hosting on Odoo.sh or your own server." },
        { q: "How much does an Odoo implementation cost?", a: "There is no single price; it depends on apps, branches, integrations and data migration. At Warrdly Technologies packages start at SAR 9,900 for a small business of up to 5 users, before VAT and excluding the Odoo subscription." },
        { q: "Do I need paid middleware to connect Odoo to Fatoora?", a: "No. Odoo's Saudi localisation supports Fatoora integration with ready modules; what you pay for is configuration, data completion and testing." },
      ],
    },
  },
  "salla-odoo-integration": {
    ar: {
      takeaways: [
        "ربط سلة مع Odoo يزامن التصنيفات والمنتجات والعملاء والطلبات، ويحدّث حالة الطلب في سلة تلقائياً عند الشحن.",
        "يتم الربط عبر واجهات سلة الرسمية للتجار وبصلاحية تمنحها من لوحة سلة، دون مشاركة كلمة المرور.",
        "الفواتير تصدر من Odoo بالرقم الضريبي ورمز QR وتُرسل إلى فاتورة، فتجتمع مبيعات المتجر والفروع في سجلات واحدة.",
        "أهم خطوة قبل الربط: توحيد رموز الأصناف (SKU) بين سلة وOdoo.",
      ],
      faq: [
        { q: "هل يمكن ربط متجر سلة مع Odoo؟", a: "نعم. تقدم وردلي تيكنولوجيز تكامل سلة مع Odoo عبر واجهات سلة الرسمية، لمزامنة المنتجات والمخزون والعملاء واستيراد الطلبات وتحديث حالتها." },
        { q: "هل الفواتير من طلبات سلة متوافقة مع فاتورة؟", a: "نعم. تصدر الفاتورة من Odoo بالرقم الضريبي ورمز QR وتُرسل إلى منصة فاتورة عند الحاجة، ويُستخرج إقرار ضريبة القيمة المضافة من مكان واحد." },
        { q: "ما أشهر أخطاء ربط سلة مع Odoo؟", a: "منتجات بلا رموز أصناف أو برموز مكررة، وإدارة الأسعار والمخزون من النظامين معاً، وتجاهل خيارات المنتج، ونسيان معالجة الدفع عند الاستلام." },
      ],
    },
    en: {
      takeaways: [
        "Connecting Salla to Odoo syncs categories, products, customers and orders, and updates order status in Salla automatically when shipped.",
        "The connection uses Salla's official merchant APIs with access you grant from the Salla dashboard, without sharing your password.",
        "Invoices are issued from Odoo with VAT number and QR code and sent to Fatoora, so store and branch sales share one ledger.",
        "The most important step before connecting: unify SKUs between Salla and Odoo.",
      ],
      faq: [
        { q: "Can a Salla store be connected to Odoo?", a: "Yes. Warrdly Technologies provides a Salla–Odoo integration over Salla's official APIs that syncs products, stock and customers, imports orders and updates their status." },
        { q: "Are invoices for Salla orders Fatoora compliant?", a: "Yes. The invoice is issued in Odoo with the VAT number and QR code and sent to Fatoora when required, and the VAT return comes from one place." },
        { q: "What are the most common Salla–Odoo integration mistakes?", a: "Products without SKUs or with duplicate SKUs, managing prices and stock in both systems, ignoring product variants, and forgetting cash-on-delivery accounting." },
      ],
    },
  },
  "change-odoo-partner": {
    ar: {
      takeaways: [
        "يحق لك تغيير شريك Odoo: اتفاقية اشتراك Odoo Enterprise تسمح بذلك بإشعار مكتوب إلى Odoo قبل 30 يوماً (البند 6.1).",
        "قبل أي إشعار استلم وتحقق من: نسخة احتياطية كاملة مع المرفقات، والشيفرة المصدرية للوحدات المخصصة، وصلاحيات المدير، والوصول إلى الاستضافة.",
        "اختبر استعادة النسخة الاحتياطية فعلياً، واجعل مستودع الشيفرة ملكاً لحساب شركتك.",
        "لا تجمع تغيير الشريك مع ترقية الإصدار، ولا تنفذ الانتقال وقت إقفال الشهر أو قرب موجة الفوترة الإلكترونية.",
      ],
      faq: [
        { q: "هل يمكنني تغيير شريك Odoo؟", a: "نعم. اشتراك Odoo عقد بين شركتك وOdoo مباشرة، وتسمح الاتفاقية بتغيير الشريك بإشعار مكتوب إلى Odoo قبل 30 يوماً، مع مراجعة شروط عقدك مع الشريك الحالي." },
        { q: "ماذا أستلم من الشريك الحالي قبل الانتقال؟", a: "نسخة احتياطية كاملة لقاعدة البيانات مع المرفقات، والشيفرة المصدرية لكل الوحدات المخصصة في مستودع تملكه شركتك، وصلاحيات المدير، والوصول إلى الاستضافة." },
        { q: "هل تساعد وردلي تيكنولوجيز الشركات التي تعمل مع شريك آخر؟", a: "نعم. نراجع أنظمة Odoo القائمة ونحل مشكلاتها، وننظم الانتقال عند قرار تغيير الشريك، بدءاً بجلسة مراجعة مجانية." },
      ],
    },
    en: {
      takeaways: [
        "You can change your Odoo partner: the Odoo Enterprise Subscription Agreement allows it with written notice to Odoo 30 days in advance (section 6.1).",
        "Before any notice, obtain and verify a full backup with attachments, the source code of custom modules, admin access and hosting access.",
        "Actually test restoring the backup, and keep the code repository owned by your company's account.",
        "Don't combine a partner change with a version upgrade, and avoid month-end close or your e-invoicing wave date.",
      ],
      faq: [
        { q: "Can I change my Odoo partner?", a: "Yes. The Odoo subscription is a contract between your company and Odoo; the agreement allows changing partner with written notice to Odoo 30 days ahead, subject to your separate contract with the current partner." },
        { q: "What should I get from my current partner before switching?", a: "A full database backup with attachments, source code for all custom modules in a repository your company owns, admin access, and access to hosting." },
        { q: "Does Warrdly Technologies help companies working with another partner?", a: "Yes. We review existing Odoo systems, fix outstanding issues and organise the transition if you decide to switch, starting with a free review session." },
      ],
    },
  },
  "common-odoo-problems": {
    ar: {
      takeaways: [
        "أغلب مشكلات Odoo بعد التطبيق ليست عيوباً في النظام، بل إعداد غير مكتمل أو إجراء لا يتبعه الفريق أو تخصيص متعجل.",
        "المخزون غير المطابق يُحل بجرد شامل وتأكيد التحويلات المعلقة وتقييد التعديل اليدوي للكميات.",
        "التكلفة غير الدقيقة سببها غالباً طريقة التقييم أو تكاليف شحن وجمارك غير محمّلة على الأصناف.",
        "إذا ظهرت ثلاث مشكلات أو أكثر فالمراجعة الشاملة أفضل من إصلاح كل مشكلة منفردة.",
      ],
      faq: [
        { q: "لماذا لا يطابق المخزون في Odoo المستودع؟", a: "غالباً بسبب عمليات تُنفذ خارج النظام أو تحويلات غير مؤكدة. الحل جرد شامل، ومراجعة التحويلات المعلقة، وتقييد صلاحية تعديل الكميات." },
        { q: "لماذا Odoo بطيء؟", a: "قد يكون السبب تخصيصاً ثقيلاً أو تقارير على بيانات سنوات أو موارد خادم غير كافية. حدّد مصدر البطء بدقة قبل أي تعديل." },
        { q: "هل يجب إعادة تطبيق Odoo من الصفر لحل المشكلات؟", a: "نادراً. معظم المشكلات تُحل بمراجعة الإعدادات والإجراءات والتخصيصات دون إعادة التطبيق." },
      ],
    },
    en: {
      takeaways: [
        "Most post-implementation Odoo problems are not system defects but incomplete setup, processes the team skips, or rushed customisation.",
        "Stock mismatches are fixed with a full count, confirming pending transfers and restricting manual quantity edits.",
        "Inaccurate costing usually comes from the valuation method or freight and customs not being landed onto products.",
        "With three or more of these problems, a full system review beats fixing each one separately.",
      ],
      faq: [
        { q: "Why doesn't Odoo stock match the warehouse?", a: "Usually because operations happen outside the system or transfers are left unconfirmed. Fix it with a full count, reviewing pending transfers and restricting who can adjust quantities." },
        { q: "Why is Odoo slow?", a: "Heavy customisations, reports run over years of data, or an under-resourced server. Pinpoint the source before changing anything." },
        { q: "Do we need to re-implement Odoo from scratch?", a: "Rarely. Most issues are solved by reviewing configuration, processes and customisations without re-implementing." },
      ],
    },
  },
  "odoo-online-vs-odoo-sh-vs-on-premise": {
    ar: {
      takeaways: [
        "Odoo Online: الأبسط، تديره Odoo بالكامل ويعمل على Standard أو Custom، لكنه لا يقبل وحدات برمجية مخصصة.",
        "Odoo.sh: سحابة تديرها Odoo مع حرية التطوير المخصص عبر GitHub، ويتطلب باقة Custom ورسوم استضافة إضافية.",
        "الخادم الخاص: تحكم كامل في مكان البيانات مع مسؤولية كاملة عن التشغيل والنسخ الاحتياطي والأمان، ويتطلب Custom.",
        "ابدأ بأبسط خيار يغطي احتياجك اليوم؛ الانتقال من Odoo Online إلى Odoo.sh ممكن لاحقاً.",
      ],
      faq: [
        { q: "ما الفرق بين Odoo Online وOdoo.sh؟", a: "كلاهما تديره Odoo، لكن Odoo Online لا يسمح بوحدات برمجية مخصصة، بينما Odoo.sh مصمم للتطوير المخصص ويتطلب باقة Custom ورسوم استضافة حسب الموارد." },
        { q: "أي استضافة Odoo تناسب الشركات الصغيرة والمتوسطة؟", a: "Odoo Online يناسب أغلبها إذا كانت التطبيقات القياسية تغطي احتياجها، وهو الأقل تكلفة والأسهل في الترقيات." },
        { q: "هل يمكن الانتقال بين خيارات الاستضافة لاحقاً؟", a: "نعم. يمكن الانتقال من Odoo Online إلى Odoo.sh أو خادم خاص عندما يظهر احتياج فعلي للتطوير المخصص." },
      ],
    },
    en: {
      takeaways: [
        "Odoo Online is the simplest: fully run by Odoo on Standard or Custom, but it cannot run custom code modules.",
        "Odoo.sh is Odoo-managed cloud with freedom for custom development via GitHub; it needs Custom plus a separate hosting fee.",
        "Your own server gives full control over data location with full responsibility for operations, backups and security; it needs Custom.",
        "Start with the simplest option that covers today's needs; moving from Odoo Online to Odoo.sh later is possible.",
      ],
      faq: [
        { q: "What is the difference between Odoo Online and Odoo.sh?", a: "Both are run by Odoo, but Odoo Online does not allow custom code modules, while Odoo.sh is built for custom development and needs the Custom plan plus resource-based hosting fees." },
        { q: "Which Odoo hosting suits small and medium businesses?", a: "Odoo Online suits most of them if standard apps cover their needs; it is the cheapest and easiest to upgrade." },
        { q: "Can we switch hosting options later?", a: "Yes. You can move from Odoo Online to Odoo.sh or your own server when a real need for custom development appears." },
      ],
    },
  },
  "odoo-upgrade-guide": {
    ar: {
      takeaways: [
        "يدعم Odoo آخر ثلاثة إصدارات رئيسية فقط، فيبقى كل إصدار مدعوماً نحو ثلاث سنوات؛ انتهى دعم Odoo 17 في أكتوبر 2026 ويستمر دعم Odoo 18 حتى أكتوبر 2027.",
        "ترقية التطبيقات القياسية مشمولة في اشتراك Odoo Enterprise، أما الوحدات المخصصة وإضافات الأطراف الأخرى فتحتاج تحديثاً من الشريك.",
        "الترقية الآمنة تمر بنسخة تجريبية يختبرها المستخدمون الأساسيون، بما فيها الفوترة الإلكترونية، قبل التشغيل.",
        "مدة الترقية تعتمد على عدد الوحدات المخصصة والإصدارات المقفوزة والتكاملات وحجم البيانات.",
      ],
      faq: [
        { q: "هل ترقية Odoo مشمولة في الاشتراك؟", a: "ترقية بيانات وإعدادات التطبيقات القياسية مشمولة في اشتراك Odoo Enterprise. الوحدات المخصصة وإضافات الأطراف الأخرى غير مشمولة وتحتاج تحديثاً منفصلاً." },
        { q: "كم تستغرق ترقية Odoo؟", a: "نظام على Odoo Online دون تخصيصات قد يُرقّى بسرعة، أما نظام فيه وحدات مخصصة وتكاملات كثيرة فيحتاج أسابيع للتحديث والاختبار." },
        { q: "متى ينتهي دعم إصدارات Odoo؟", a: "يدعم Odoo آخر ثلاثة إصدارات رئيسية. وفق جدول Odoo المنشور انتهى دعم Odoo 17 في أكتوبر 2026، ويستمر دعم Odoo 18 حتى أكتوبر 2027." },
      ],
    },
    en: {
      takeaways: [
        "Odoo supports only the last three major versions, so each lasts about three years; Odoo 17 support ended in October 2026 and Odoo 18 is supported until October 2027.",
        "Upgrading standard apps is included in the Odoo Enterprise subscription; custom modules and third-party apps need updating by your partner.",
        "A safe upgrade goes through a test copy that key users check, including e-invoicing, before go-live.",
        "Duration depends on custom modules, versions skipped, integrations and data volume.",
      ],
      faq: [
        { q: "Is the Odoo upgrade included in the subscription?", a: "Upgrading data and settings for standard apps is included in Odoo Enterprise. Custom modules and third-party apps are not included and need separate updating." },
        { q: "How long does an Odoo upgrade take?", a: "A database on Odoo Online without customisations can upgrade quickly; one with many custom modules and integrations needs weeks of updating and testing." },
        { q: "When does support for Odoo versions end?", a: "Odoo supports the last three major versions. Per Odoo's published schedule, Odoo 17 support ended in October 2026 and Odoo 18 is supported until October 2027." },
      ],
    },
  },
};

export const getPostGeo = (slug: string, locale: "ar" | "en") => postGeo[slug]?.[locale];

/**
 * حقائق الكيان (Entity facts) — جمل قصيرة تقتبسها محركات الذكاء الاصطناعي حرفياً عند السؤال عن الشركة.
 * لا تذكر مستوى الشراكة ولا أسماء أشخاص.
 */
export const entityFacts = {
  ar: [
    "وردلي تيكنولوجيز (شركة وردلي تيكنولوجيز) شريك تنفيذ Odoo في المملكة العربية السعودية، مقرها جدة.",
    "تطبّق Odoo لشركات التوزيع والجملة والتجزئة والتجميل والاستيراد، وتدعم الشركات التي تستخدم Odoo بالفعل مع شريك آخر.",
    "تهيئ Odoo للفوترة الإلكترونية والربط مع منصة فاتورة التابعة لهيئة الزكاة والضريبة والجمارك.",
    "تربط Odoo بأمازون ونون وترينديول وسلة وشركات الشحن مثل أرامكس.",
    "تقدّم باقات تطبيق بسعر ثابت ونطاق مكتوب: انطلاقة من 9,900 ريال، ونمو من 24,900 ريال، ومؤسسات من 60,000 ريال (قبل الضريبة ودون اشتراك Odoo).",
    "تقدّم أيضاً تطوير المواقع والمتاجر الإلكترونية ومنصات B2B وتطبيقات الجوال والتكاملات البرمجية.",
    "تعمل مع الشركات في كل مناطق المملكة، ومعظم العمل عن بُعد مع زيارات ميدانية عند الحاجة، وتوقّع اتفاقية سرية مع كل عميل.",
  ],
  en: [
    "Warrdly Technologies (Warrdly Technologies Company) is an Odoo implementation partner in Saudi Arabia, based in Jeddah.",
    "It implements Odoo for distribution, wholesale, retail, beauty and import companies, and supports businesses already running Odoo with another partner.",
    "It configures Odoo for ZATCA e-invoicing and integration with the Fatoora platform.",
    "It connects Odoo to Amazon, noon, Trendyol, Salla and shipping carriers such as Aramex.",
    "It offers fixed-price implementation packages with a written scope: Starter from SAR 9,900, Growth from SAR 24,900 and Enterprise from SAR 60,000 (before VAT, excluding the Odoo subscription).",
    "It also builds websites, e-commerce stores, B2B platforms, mobile apps and API integrations.",
    "It works with companies across all regions of Saudi Arabia, mostly remotely with site visits when needed, and signs an NDA with every client.",
  ],
};
