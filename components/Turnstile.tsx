"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

type TurnstileApi = {
  render(el: HTMLElement, opts: Record<string, unknown>): string;
  reset(id?: string): void;
  remove(id: string): void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
    __turnstileLoading?: Promise<void>;
  }
}

export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

function loadScript() {
  if (window.turnstile) return Promise.resolve();
  if (!window.__turnstileLoading) {
    window.__turnstileLoading = new Promise<void>((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      s.async = true;
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => {
        window.__turnstileLoading = undefined;
        reject(new Error("turnstile script failed"));
      };
      document.head.appendChild(s);
    });
  }
  return window.__turnstileLoading;
}

export type TurnstileHandle = { reset(): void };

/**
 * Cloudflare Turnstile widget. Turnstile adds a hidden `cf-turnstile-response`
 * input inside the container, so a surrounding <form> picks the token up via FormData.
 * Renders nothing when NEXT_PUBLIC_TURNSTILE_SITE_KEY is not set.
 */
export const Turnstile = forwardRef<TurnstileHandle, { locale: string; className?: string }>(
  function Turnstile({ locale, className }, ref) {
    const el = useRef<HTMLDivElement>(null);
    const id = useRef<string | null>(null);

    useImperativeHandle(ref, () => ({
      reset() {
        if (id.current && window.turnstile) window.turnstile.reset(id.current);
      },
    }));

    useEffect(() => {
      if (!TURNSTILE_SITE_KEY) return;
      let cancelled = false;
      loadScript()
        .then(() => {
          if (cancelled || !el.current || !window.turnstile) return;
          id.current = window.turnstile.render(el.current, {
            sitekey: TURNSTILE_SITE_KEY,
            language: locale === "en" ? "en" : "ar",
            appearance: "interaction-only",
            action: "lead",
          });
        })
        .catch((err) => console.error(err));
      return () => {
        cancelled = true;
        if (id.current && window.turnstile) window.turnstile.remove(id.current);
        id.current = null;
      };
    }, [locale]);

    if (!TURNSTILE_SITE_KEY) return null;
    return <div ref={el} className={className} />;
  },
);
