"use client";

import { useEffect } from "react";
import { site } from "@/content/site";

type Fn = (...args: unknown[]) => void;
type Win = Window & {
  clarity?: Fn;
  gtag?: Fn;
  fbq?: Fn;
  ttq?: { track: Fn };
  snaptr?: Fn;
  lintrk?: Fn;
};

/** Standard event names per ad platform for our conversion events. */
const AD_EVENTS: Record<string, { meta: string; tiktok: string; snap: string; linkedin?: "lead" | "contact" }> = {
  lead_submit: { meta: "Lead", tiktok: "SubmitForm", snap: "SIGN_UP", linkedin: "lead" },
  whatsapp_click: { meta: "Contact", tiktok: "Contact", snap: "CUSTOM_EVENT_1", linkedin: "contact" },
  call_click: { meta: "Contact", tiktok: "Contact", snap: "CUSTOM_EVENT_2", linkedin: "contact" },
  email_click: { meta: "Contact", tiktok: "Contact", snap: "CUSTOM_EVENT_3", linkedin: "contact" },
};

/** Send a conversion event to whichever analytics / ad tools are loaded. */
export function track(name: string) {
  const w = window as Win;
  const ad = AD_EVENTS[name];
  const safe = (fn: () => void) => {
    try {
      fn();
    } catch {
      /* analytics must never break the page */
    }
  };
  safe(() => w.clarity?.("event", name));
  safe(() => w.gtag?.("event", name));
  if (ad) {
    safe(() => w.fbq?.("track", ad.meta, { content_name: name }));
    safe(() => w.ttq?.track(ad.tiktok, { content_name: name }));
    safe(() => w.snaptr?.("track", ad.snap));
    const liId = ad.linkedin ? site.pixels.linkedinConversions[ad.linkedin] : undefined;
    if (liId) safe(() => w.lintrk?.("track", { conversion_id: liId }));
  }
}

/**
 * - Tracks WhatsApp / call / email clicks and lead-form submissions as conversion events.
 * - Loads the Odoo live chat on desktop only, once the page is idle: on phones the WhatsApp
 *   button is the contact channel, and the two floating bubbles used to overlap.
 */
export function SiteScripts({ livechat }: { livechat?: { url: string; channelId: number } }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      const href = a?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click");
      else if (href.startsWith("tel:")) track("call_click");
      else if (href.startsWith("mailto:")) track("email_click");
    };
    const onLead = () => track("lead_submit");
    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("warrdly:lead", onLead);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("warrdly:lead", onLead);
    };
  }, []);

  useEffect(() => {
    if (!livechat?.url || !window.matchMedia("(min-width: 768px)").matches) return;
    const load = () => {
      for (const src of [`${livechat.url}/im_livechat/loader/${livechat.channelId}`, `${livechat.url}/im_livechat/assets_embed.js`]) {
        const s = document.createElement("script");
        s.src = src;
        s.async = false; // keep loader → assets order
        document.body.appendChild(s);
      }
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(load, { timeout: 4000 });
    else setTimeout(load, 2500);
  }, [livechat?.url, livechat?.channelId]);

  return null;
}
