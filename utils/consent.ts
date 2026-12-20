import { linkPageType } from './linkPages';
import { loadMetaPixel, shutDownMetaPixel } from './metaPixel';
import { loadPostHog, shutDownPostHog } from './posthog';

/**
 * One analytics choice for every non-essential tool on perflection.ai, with two starting points:
 *
 *  - Opt-in ("choice" banner): visitors whose browser is set to a European time zone (the EU/EEA,
 *    the UK and Switzerland need consent before analytics cookies), an unknown or UTC time zone, or
 *    who send Global Privacy Control. Nothing optional runs until Accept: Google Analytics stays in
 *    Consent Mode v2 with every storage type denied (no cookies, cookieless pings only); Clarity,
 *    PostHog and Meta Pixel never load.
 *  - Opt-out ("notice" banner): everyone else. Google Analytics, PostHog and Meta Pixel run from the
 *    first page view; the banner says so and offers OK and Opt out. Opt out turns them off for real. Clarity
 *    (session recordings) still waits for an explicit OK/Accept everywhere: recording tools are
 *    what US wiretap-law suits target.
 *  - Accept / OK: Google Analytics gets analytics and ads storage, PostHog loads, and Meta Pixel and
 *    Clarity load (neither ever on link pages, see utils/linkPages.ts).
 *  - Legal pages (/privacy, /terms, /legal/…) load no analytics whatever the choice.
 *
 * The choice is kept in localStorage for a year, then the banner asks again. The inline script at
 * the top of index.html reads the same keys and repeats the time-zone and GPC rule to set Google's
 * consent default before gtag.js loads: keep STORAGE_KEY, OLD_STORAGE_KEY, MAX_AGE_MS, OPT_IN_TIME_ZONE and the
 * consent states below in step with it. Google also gets a region default that keeps visitors whose
 * IP address is in the EEA, the UK or Switzerland denied until they choose, whatever their time zone.
 */
export type ConsentChoice = 'granted' | 'denied';

const STORAGE_KEY = 'sl_consent_v2';
// The choice made before Meta Pixel was on the site (December 2026). A Decline / Opt out still
// stands. An OK / Accept did not cover Meta, so those visitors see the new banner.
const OLD_STORAGE_KEY = 'sl_consent_v1';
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

const readStored = (key: string): ConsentChoice | null => {
  try {
    const stored = JSON.parse(window.localStorage.getItem(key) ?? 'null');
    if (!stored || (stored.choice !== 'granted' && stored.choice !== 'denied')) return null;
    if (typeof stored.at !== 'number' || Date.now() - stored.at > MAX_AGE_MS) return null;
    return stored.choice;
  } catch {
    return null;
  }
};

export const readConsent = (): ConsentChoice | null =>
  readStored(STORAGE_KEY) ?? (readStored(OLD_STORAGE_KEY) === 'denied' ? 'denied' : null);

/**
 * Time zones where analytics wait for Accept: Europe (EU/EEA, UK, Switzerland and their neighbours),
 * the EU's Atlantic islands and overseas regions, Cyprus, and UTC/unknown (privacy browsers report
 * UTC). Same pattern as the inline script in index.html: change both together.
 */
export const OPT_IN_TIME_ZONE =
  /^(Europe\/|Atlantic\/(Azores|Madeira|Canary|Faroe|Faeroe|Reykjavik)$|Arctic\/Longyearbyen$|Asia\/(Nicosia|Famagusta)$|Africa\/Ceuta$|America\/(Guadeloupe|Martinique|Cayenne|St_Barthelemy|Marigot)$|Indian\/(Reunion|Mayotte)$|Etc\/|UTC$|GMT$|UCT$|Universal$|Zulu$)/;

const timeZone = (): string => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
};

/** The browser's Global Privacy Control signal: an opt-out we honour everywhere. */
export const sendsGlobalPrivacyControl = (): boolean =>
  (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

export type BannerMode = 'choice' | 'notice';

/** "choice": nothing runs until Accept. "notice": analytics run until the visitor opts out. */
export const bannerMode = (): BannerMode => {
  const zone = timeZone();
  return !zone || OPT_IN_TIME_ZONE.test(zone) || sendsGlobalPrivacyControl() ? 'choice' : 'notice';
};

/** The choice in effect: the stored one, else on by default where only a notice is needed. */
export const effectiveConsent = (): ConsentChoice | null =>
  readConsent() ?? (bannerMode() === 'notice' ? 'granted' : null);

let postHogStarted = false;
let clarityStarted = false;
let pixelStarted = false;

/**
 * PostHog and Meta Pixel whenever analytics are on; Clarity only after an explicit OK/Accept. Once
 * each per page view, never on legal pages, Meta Pixel and Clarity never on link pages.
 */
const loadOptionalTools = (explicitOk: boolean): void => {
  if (analyticsDisabledHere()) return;
  if (!postHogStarted) {
    postHogStarted = true;
    void loadPostHog();
  }
  pixelStarted = loadMetaPixel();
  if (explicitOk && !clarityStarted && !linkPageType()) {
    clarityStarted = true;
    loadClarity();
  }
};

/** Called once when the app starts: a choice made on an earlier visit, or the notice default. */
export const startConsentedAnalytics = (): void => {
  const stored = readConsent();
  if (stored === 'granted') loadOptionalTools(true);
  else if (stored === null && bannerMode() === 'notice') loadOptionalTools(false);
};

/**
 * The visitor pressed Accept / OK or Decline / Opt out, in the banner or later in Cookie settings.
 */
export const saveConsent = (choice: ConsentChoice): void => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Private mode without storage: the choice holds for this page view only.
  }
  window.gtag?.('consent', 'update', choice === 'granted' ? GRANTED : DENIED);

  if (choice === 'granted') {
    loadOptionalTools(true);
    return;
  }

  // Decline / Opt out while tools ran (the notice default, or an earlier Accept): drop what they
  // stored, and reload so Clarity, PostHog and Meta Pixel, if they ran on this page, are gone too.
  shutDownPostHog();
  shutDownMetaPixel();
  const hadData = clearAnalyticsStorage();
  if (postHogStarted || clarityStarted || pixelStarted || hadData) window.location.reload();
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

// First-party cookies the tools set: Google Analytics / Ads (_ga, _ga_<id>, _gid, _gat, _gcl_*),
// Clarity (_clck, _clsk), PostHog (ph_*) and Meta Pixel (_fbp, _fbc). Clarity's own clarity.ms cookies belong to
// Microsoft's domain and can't be removed from here.
const ANALYTICS_COOKIE = /^(_ga|_gid|_gat|_gcl_|_clck|_clsk|_fbp|_fbc|ph_)/;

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
