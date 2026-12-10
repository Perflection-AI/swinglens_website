import { linkPageType } from './linkPages';
import { loadPostHog, shutDownPostHog } from './posthog';

/**
 * One cookie choice for every non-essential tool on perflection.ai.
 *
 *  - No choice yet, or Decline: Google Analytics runs in Consent Mode v2 with every storage type
 *    denied, so it sets no cookies and sends only cookieless pings. Clarity and PostHog never load.
 *  - Accept: Google Analytics gets analytics and ads storage, Clarity loads (never on link pages,
 *    see utils/linkPages.ts) and PostHog loads.
 *  - Legal pages (/privacy, /terms, /legal/…) load no analytics whatever the choice.
 *
 * The choice is kept in localStorage for a year, then the banner asks again. The inline script at
 * the top of index.html reads the same key to set Google's consent default before gtag.js loads:
 * keep STORAGE_KEY, MAX_AGE_MS and the consent states below in step with it.
 */
export type ConsentChoice = 'granted' | 'denied';

const STORAGE_KEY = 'sl_consent_v1';
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
const OPEN_SETTINGS_EVENT = 'sl:open-cookie-settings';

// Remarketing (ad_personalization) stays denied even after Accept: the banner and the privacy
// policy don't offer personalised ads. Turn it on here and in index.html only together with them.
const GRANTED = {
  analytics_storage: 'granted',
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'denied',
} as const;
const DENIED = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
} as const;

declare global {
  interface Window {
    __DISABLE_SITE_ANALYTICS__?: boolean;
    gtag?: (...args: unknown[]) => void;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

/** Legal pages: the inline script in index.html set this and loaded nothing. */
export const analyticsDisabledHere = (): boolean => window.__DISABLE_SITE_ANALYTICS__ === true;

export const readConsent = (): ConsentChoice | null => {
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (!stored || (stored.choice !== 'granted' && stored.choice !== 'denied')) return null;
    if (typeof stored.at !== 'number' || Date.now() - stored.at > MAX_AGE_MS) return null;
    return stored.choice;
  } catch {
    return null;
  }
};

let optionalToolsLoaded = false;

/** Clarity and PostHog, once per page view, only after Accept and never on legal pages. */
const loadOptionalTools = (): void => {
  if (optionalToolsLoaded || analyticsDisabledHere()) return;
  optionalToolsLoaded = true;
  if (!linkPageType()) loadClarity();
  void loadPostHog();
};

/** Called once when the app starts: picks up a choice made on an earlier visit. */
export const startConsentedAnalytics = (): void => {
  if (readConsent() === 'granted') loadOptionalTools();
};

/** The visitor pressed Accept or Decline, in the banner or later in Cookie settings. */
export const saveConsent = (choice: ConsentChoice): void => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Private mode without storage: the choice holds for this page view only.
  }
  window.gtag?.('consent', 'update', choice === 'granted' ? GRANTED : DENIED);

  if (choice === 'granted') {
    loadOptionalTools();
    return;
  }

  // Decline after an earlier Accept: drop what the tools stored, and reload so Clarity and PostHog,
  // if they were running on this page, are gone too.
  shutDownPostHog();
  const hadData = clearAnalyticsStorage();
  if (optionalToolsLoaded || hadData) window.location.reload();
};

/** The footer's "Cookie settings" link. */
export const openCookieSettings = (): void => {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
};

export const onOpenCookieSettings = (handler: () => void): (() => void) => {
  window.addEventListener(OPEN_SETTINGS_EVENT, handler);
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handler);
};

// Microsoft Clarity's own loader snippet, unchanged apart from running on demand.
const loadClarity = (): void => {
  if (window.clarity) return;
  ((c: any, l: Document, a: string, r: string, i: string) => {
    c[a] = c[a] || function (...args: unknown[]) { (c[a].q = c[a].q || []).push(args); };
    const t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.src = 'https://www.clarity.ms/tag/' + i;
    const y = l.getElementsByTagName(r)[0];
    y.parentNode?.insertBefore(t, y);
  })(window, document, 'clarity', 'script', 'xxdpzczu01');
};

// First-party cookies the three tools set: Google Analytics / Ads (_ga, _ga_<id>, _gid, _gat,
// _gcl_*), Clarity (_clck, _clsk) and PostHog (ph_*). Clarity's own clarity.ms cookies belong to
// Microsoft's domain and can't be removed from here.
const ANALYTICS_COOKIE = /^(_ga|_gid|_gat|_gcl_|_clck|_clsk|ph_)/;

/** Removes the tools' cookies and PostHog's storage. Returns whether anything was there. */
const clearAnalyticsStorage = (): boolean => {
  let found = false;
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!ANALYTICS_COOKIE.test(name)) continue;
    found = true;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      for (const key of Object.keys(storage)) {
        if (key.startsWith('ph_') || key.startsWith('__ph_')) {
          storage.removeItem(key);
          found = true;
        }
      }
    } catch {
      // Storage unavailable: nothing was stored there either.
    }
  }
  return found;
};
