"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/i18n/config";

type TurnstileApi = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading: Promise<void> | undefined;

function loadScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loading = undefined;
      reject(new Error("Turnstile did not load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

/**
 * Cloudflare's bot check. It puts a `cf-turnstile-response` field inside the
 * form, which the server action verifies (src/lib/turnstile.ts). A token works
 * once, so the widget resets after every answer from the server.
 * Without JS there is no widget and no token: the message still reaches the
 * team, but no confirmation email is sent.
 */
export function Turnstile({ siteKey, locale, resetOn }: { siteKey: string; locale: Locale; resetOn: unknown }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useRef<string | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    loadScript()
      .then(() => {
        if (cancelled || !ref.current || !window.turnstile) return;
        id.current = window.turnstile.render(ref.current, { sitekey: siteKey, language: locale, theme: "light", size: "flexible" });
      })
      .catch(() => {}); // Blocked or offline: the server treats it as unverified.
    return () => {
      cancelled = true;
      if (id.current) window.turnstile?.remove(id.current);
      id.current = undefined;
    };
  }, [siteKey, locale]);

  useEffect(() => {
    if (id.current) window.turnstile?.reset(id.current);
  }, [resetOn]);

  return <div ref={ref} className="min-h-[65px]" />;
}
