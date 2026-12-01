import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// AI search & assistant crawlers are explicitly welcome: being read by them is how the site gets cited
// in ChatGPT, Claude, Perplexity, Gemini / Google AI Overviews and Copilot answers (GEO).
// NOTE: Cloudflare's "Managed robots.txt / Block AI bots" setting prepends its own rules and overrides these;
// keep it switched off for tech.warrdly.com (see docs/GEO.md).
const AI_BOTS = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot",
  "Claude-SearchBot", "Claude-User", "ClaudeBot",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "GoogleOther", "Applebot", "Applebot-Extended",
  "Bingbot", "MistralAI-User", "DuckAssistBot", "YouBot", "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_BOTS, allow: "/", disallow: "/api/" },
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
