import { appStoreUrl } from './appHandoff';
import { isFacebookInApp, isInstagramInApp, isTikTokInApp } from './inAppBrowser';
import { linkPageType } from './linkPages';

/**
 * Where this visit came from, passed on to the App Store as the App Store Connect campaign token
 * (`ct`), so App Store Connect → Analytics → Campaigns shows downloads per source (`web_instagram`,
 * `web_google`, …) instead of one "perflection.ai website" line.
 *
 * Worked out once, when the page loads, and kept in memory only (no cookie or storage): the site is
 * one page app, so it holds while the visitor moves between pages, and a reload works it out again.
 * In order:
 *  1. `?utm_source=` on the landing URL (lower case, letters, digits, `-` and `_`, 30 characters);
 *  2. the social app whose in-app browser opened the page (Instagram, Facebook, TikTok);
 *  3. the referring site, for a short list of known sites (search engines, social networks).
 * Nothing found: the old token, `perflection.ai website`, so App Store Connect's history carries on.
 *
 * Link pages (/invite, /f, /student-invite, /login) keep their own tokens (utils/appHandoff.ts).
 */
const DEFAULT_CAMPAIGN = 'perflection.ai website';

// Referring host (or its parent domain) → source name.
const REFERRERS: Array<[RegExp, string]> = [
  [/(^|\.)instagram\.com$/, 'instagram'],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$/, 'facebook'],
  [/(^|\.)tiktok\.com$/, 'tiktok'],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'linkedin'],
  [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
  [/(^|\.)(x\.com|twitter\.com|t\.co)$/, 'x'],
  [/(^|\.)reddit\.com$/, 'reddit'],
  [/(^|\.)(threads\.net|threads\.com)$/, 'threads'],
  [/(^|\.)(xiaohongshu\.com|xhslink\.com)$/, 'rednote'],
  [/(^|\.)(weixin\.qq\.com|wechat\.com)$/, 'wechat'],
  [/(^|\.)google\.[a-z.]+$/, 'google'],
  [/(^|\.)bing\.com$/, 'bing'],
  [/(^|\.)duckduckgo\.com$/, 'duckduckgo'],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, 'chatgpt'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
];

const cleanSource = (value: string | null): string | null => {
  if (!value) return null;
  const cleaned = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 30);
  return cleaned || null;
};

const fromUtm = (): string | null => {
  try {
    return cleanSource(new URLSearchParams(window.location.search).get('utm_source'));
  } catch {
    return null;
  }
};

const fromInAppBrowser = (): string | null => {
  if (isInstagramInApp()) return 'instagram';
  if (isFacebookInApp()) return 'facebook';
  if (isTikTokInApp()) return 'tiktok';
  return null;
};

const fromReferrer = (): string | null => {
  try {
    if (!document.referrer) return null;
    const host = new URL(document.referrer).hostname.toLowerCase();
    if (host === window.location.hostname) return null;
    for (const [pattern, source] of REFERRERS) {
      if (pattern.test(host)) return source;
    }
  } catch {
    // An unreadable referrer: no source.
  }
  return null;
};

const detect = (): string | null => {
  if (typeof window === 'undefined' || linkPageType()) return null;
  return fromUtm() ?? fromInAppBrowser() ?? fromReferrer();
};

const SOURCE = detect();

/** `instagram`, `google`, … or null when the visit's source is unknown. */
export const visitSource = (): string | null => SOURCE;

/** The App Store link for the website's own download buttons, tagged with this visit's source. */
export const websiteAppStoreUrl = (): string =>
  appStoreUrl(SOURCE ? `web_${SOURCE}` : DEFAULT_CAMPAIGN);
