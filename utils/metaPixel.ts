import { linkPageType } from './linkPages';

/**
 * Meta Pixel on the marketing pages: tells Meta which ads bring visitors who open the App Store.
 *
 * Loaded under the same rule as Google Analytics and PostHog (utils/consent.ts): by default outside
 * Europe, only after Accept in Europe, with a UTC/unknown time zone or with Global Privacy Control.
 * Never on legal pages, and never on link pages (utils/linkPages.ts): Meta gets the full page
 * address, and theirs carry codes, tokens and names.
 *
 * Events, and nothing else:
 *  - `PageView`: each page, also when a section opens at its own address (fbevents.js does this);
 *  - `ViewContent`: once, when the visitor has read the part that shows what the app does;
 *  - `AppStoreTap` (custom): a tap on a download button. Not `Lead`: Meta defines that as a
 *    completed sign-up, and a tap on a store button is not one.
 *
 * `autoConfig` is off, so the Pixel does not collect button texts or page metadata by itself. Keep
 * "Automatic advanced matching" off in Events Manager too: it would read the contact form's email.
 */

// The "Sneaky Academy Event Data" dataset in Meta Events Manager. Pixel IDs are public.
const PIXEL_ID = '3018204271874881';
const SITE_HOSTS = ['perflection.ai', 'www.perflection.ai'];

// Local testing only: VITE_META_PIXEL_ID in .env.local loads the Pixel on any host.
const ENV_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let started = false;

const pixelId = (): string | null =>
  ENV_PIXEL_ID || (SITE_HOSTS.includes(window.location.hostname) ? PIXEL_ID : null);

/** When analytics are on (utils/consent.ts). Returns whether the Pixel runs on this page. */
export const loadMetaPixel = (): boolean => {
  if (started) return true;
  const id = pixelId();
  if (!id || linkPageType() || window.fbq) return false;
  started = true;

  // Meta's base code, typed: calls wait in `queue` until fbevents.js has loaded.
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  window.fbq = fbq;
  window._fbq ??= fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  fbq('set', 'autoConfig', false, id);
  fbq('init', id);
  fbq('track', 'PageView');
  return true;
};

/** The visitor has read what the app does. Once per page load. */
let featuresSeen = false;
export const trackFeaturesRead = (): void => {
  if (!started || featuresSeen) return;
  featuresSeen = true;
  window.fbq?.('track', 'ViewContent', { content_name: 'features' });
};

/** A tap on any App Store button; `ct` is the App Store campaign that button opens. */
export const trackMetaAppStoreTap = (ct: string | null): void => {
  if (started) window.fbq?.('trackCustom', 'AppStoreTap', { ct });
};

/** Decline / Opt out while the Pixel runs: nothing more is sent. The page then reloads without it. */
export const shutDownMetaPixel = (): void => {
  if (started) window.fbq?.('consent', 'revoke');
};
