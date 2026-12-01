# GEO — الظهور في إجابات محركات الذكاء الاصطناعي

الهدف: أن تُذكر **وردلي تيكنولوجيز** وتُقتبس صفحاتها عندما يسأل أحد ChatGPT أو Perplexity أو Gemini / Google AI Overviews أو Copilot أو Claude عن «شريك Odoo في السعودية» أو «تكلفة Odoo» أو «ربط Odoo مع فاتورة/سلة/نون».

## 1) ما أُضيف في الكود

| التحسين | الملف | الأثر |
|---|---|---|
| `/llms.txt` و`/llms-full.txt` (عربي + إنجليزي) تُولَّد تلقائياً من محتوى الموقع | `lib/llms.ts`، `app/llms.txt/`، `app/llms-full.txt/` | دليل نصي نظيف لمساعدات الذكاء الاصطناعي: حقائق الشركة، الباقات والأسعار، الصفحات، المقالات كاملة، كل الأسئلة الشائعة |
| «الخلاصة» في أعلى كل مقال (إجابة مباشرة) | `content/geo.ts` + صفحة المقال | المحركات تقتبس الجمل القصيرة المكتفية بذاتها في أول الصفحة |
| أسئلة شائعة لكل مقال + `FAQPage` | `content/geo.ts` + صفحة المقال | صيغة سؤال/جواب تطابق طريقة سؤال المستخدمين للذكاء الاصطناعي |
| إظهار «آخر تحديث» في المقال | صفحة المقال | الحداثة عامل ترجيح قوي في الاقتباس |
| `robots.txt` يرحّب صراحةً بزواحف الذكاء الاصطناعي (OAI-SearchBot، GPTBot، ClaudeBot، PerplexityBot، Google-Extended…) | `app/robots.ts` | — يتطلب تعطيل إعداد Cloudflare أدناه ليعمل |
| Schema أغنى: `WebSite`، و`hasOfferCatalog` بالأسعار، و`contactPoint`، و`knowsAbout` موسّع، و`areaServed` بالمدن، و`Blog`، و`speakable` | `app/[locale]/layout.tsx`، صفحات المدونة | يعرّف الكيان (من أنتم، أين، بكم) بوضوح للآلات |

لإضافة خلاصة وأسئلة لمقال جديد: أضف عنصراً بنفس `slug` في `content/geo.ts`. كل نقطة يجب أن تُفهم وحدها، وفيها رقم أو حقيقة محددة.

## 2) إجراء عاجل خارج الكود — Cloudflare يحجب زواحف الذكاء الاصطناعي الآن ⚠️

ملف robots.txt الحالي على tech.warrdly.com يحتوي قواعد أضافتها Cloudflare تلقائياً، تحجب نحو 40 زاحفاً منها GPTBot وClaudeBot وGoogle-Extended وApplebot-Extended. هذا وحده كفيل بإخفاء الموقع من إجابات الذكاء الاصطناعي مهما حسّنّا المحتوى.

في لوحة Cloudflare ← نطاق warrdly.com ← قسم Security / AI Crawl Control (أو Bots):
1. عطّل «Block AI bots» / «Block AI training bots» لهذا النطاق.
2. عطّل «Managed robots.txt» (Instruct AI bot traffic with robots.txt) حتى يُخدم ملف robots.txt الخاص بالموقع كما هو.
3. تأكد أن «Bot Fight Mode» لا يتحدى زواحف البحث، وأن AI Crawl Control يسمح لـ OAI-SearchBot وPerplexityBot وClaude-SearchBot.
4. تحقق بعد النشر: افتح https://tech.warrdly.com/robots.txt ويجب ألا يظهر فيه `Content-Signal` ولا قائمة `Disallow` الطويلة.

## 3) إشارات خارج الموقع (أكبر أثر بعد Cloudflare)

محركات الذكاء الاصطناعي تثق بما يتكرر عنك في مصادر مستقلة:
1. **Bing Webmaster Tools**: أضف الموقع وأرسل sitemap. ChatGPT Search وCopilot يعتمدان على فهرس Bing (IndexNow مفعّل مسبقاً في `npm run deploy:cf`).
2. **Google Search Console**: أرسل sitemap وراقب ظهور الصفحات في AI Overviews.
3. **ملف Google التجاري (Google Business Profile)** باسم «وردلي تيكنولوجيز» وعنوان جدة، ثم ضع رابطه في `site.sameAs` في `content/site.ts`.
4. **صفحة LinkedIn للشركة** وضع رابطها في `site.sameAs`.
5. **دليل شركاء Odoo** (odoo.com/partners): أكمل وصف الشركة بالعربية والإنجليزية ورابط الموقع. ملاحظة: الصفحة تعرض مستوى الشراكة، فقرّر قبل وضع رابطها في `sameAs`.
6. ذكر الشركة في مواقع عربية موثوقة: مقالات ضيف، أدلة شركات سعودية، ردود مفيدة في مجتمعات Odoo العربية. الاتساق في الاسم والوصف مهم.

## 4) القياس

- كل شهر اسأل ChatGPT وPerplexity وGemini وCopilot: «أفضل شريك Odoo في جدة»، «كم تكلفة Odoo في السعودية»، «ربط Odoo مع سلة»، «Odoo partner Saudi Arabia»، وسجّل هل ذُكرتم وأي صفحة اقتُبست.
- راقب في Cloudflare Analytics الزيارات القادمة من chatgpt.com وperplexity.ai وgemini.google.com وcopilot.microsoft.com، وطلبات الزواحف في AI Crawl Control.
