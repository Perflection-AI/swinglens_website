/**
 * Analytics and the cookie choice for the Sneaky Academy marketing pages (site/next.html), which
 * are plain HTML rather than part of the React app. scripts/postbuild.mjs puts the same consent
 * bootstrap that index.html has in their <head>, then loads this file. It reuses utils/consent.ts,
 * so the rules (opt-in vs notice, Clarity only after OK, legal pages excluded) are identical to the
 * React pages, and the choice is shared through the same localStorage key.
 */
import {
  analyticsDisabledHere,
  bannerMode,
  ConsentChoice,
  onOpenCookieSettings,
  openCookieSettings,
  readConsent,
  saveConsent,
  startConsentedAnalytics,
} from './utils/consent';
import { trackAppStoreTap } from './utils/analytics';
import { trackFeaturesRead } from './utils/metaPixel';
import { websiteAppStoreUrl } from './utils/visitSource';

startConsentedAnalytics();

// App Store links: same campaign token as the React pages (web_instagram, web_google, ...), and
// the same app_store_tap event.
const storeUrl = websiteAppStoreUrl();
const isStoreLink = (a: Element | null): a is HTMLAnchorElement =>
  !!a && a instanceof HTMLAnchorElement && /(^|\.)apps\.apple\.com$/.test(a.hostname);
document.querySelectorAll('a[href]').forEach((a) => {
  if (isStoreLink(a)) a.href = storeUrl;
});
document.addEventListener(
  'click',
  (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href]') ?? null;
    if (!isStoreLink(a)) return;
    a.href = storeUrl;
    trackAppStoreTap(storeUrl);
  },
  true,
);

// "Read what the app does": the Capture or Diagnose chapter on screen for two seconds, or the
// golfers' page open. Meta Pixel's ViewContent, at most once per page load.
const READ_MS = 2000;
const features = document.querySelectorAll('#c1, #c3');
if (features.length && 'IntersectionObserver' in window) {
  const timers = new Map<Element, number>();
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        window.clearTimeout(timers.get(target));
        if (isIntersecting) timers.set(target, window.setTimeout(trackFeaturesRead, READ_MS));
      }),
    { threshold: 0.4 },
  );
  features.forEach((chapter) => observer.observe(chapter));
}
const onSheet = (name: unknown) => {
  if (name === 'golfers') window.setTimeout(trackFeaturesRead, READ_MS);
};
window.addEventListener('sheet', (e) => onSheet((e as CustomEvent).detail));
onSheet((window as Window & { __nxSheet?: string | null }).__nxSheet);

// Footer "Cookie settings".
const settings = document.getElementById('ckSet');
if (settings) {
  settings.hidden = false;
  settings.addEventListener('click', openCookieSettings);
}

// The banner: same words and buttons as components/ConsentBanner.tsx, in the dark site's style.
const CSS = `
.sa-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:60;max-width:400px;padding:18px 18px 16px;border:1px solid rgba(159,230,220,.25);background:rgba(6,12,16,.97);color:#fbf8ec;font:13px/1.5 Manrope,system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.5);clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)}
@media(min-width:640px){.sa-ck{left:24px;right:auto;bottom:24px}}
.sa-ck b{display:block;font-size:15px;margin-bottom:6px}
.sa-ck p{margin:0;color:#a9b8b6}
.sa-ck p a{color:#f6c744;font-weight:700}
.sa-ck .cur{margin-top:8px}
.sa-ck .row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.sa-ck button{all:unset;cursor:pointer;text-align:center;padding:10px 12px;font-weight:700;font-size:13px;border:1px solid #f6c744}
.sa-ck .no{color:#f6c744}
.sa-ck .yes{background:#f6c744;color:#1c1600}
.sa-ck button:focus-visible{outline:2px solid #9fe6dc;outline-offset:2px}
`;

const mode = bannerMode();
let box: HTMLDivElement | null = null;

const close = () => {
  box?.remove();
  box = null;
};

const open = () => {
  if (box) return;
  const current = readConsent();
  const notice = mode === 'notice';
  if (!document.getElementById('sa-ck-css')) {
    const style = document.createElement('style');
    style.id = 'sa-ck-css';
    style.textContent = CSS;
    document.head.appendChild(style);
  }
  box = document.createElement('div');
  box.className = 'sa-ck';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'false');
  box.setAttribute('aria-labelledby', 'sa-ck-t');
  box.setAttribute('aria-describedby', 'sa-ck-d');
  const text = notice
    ? 'We use Google Analytics, PostHog and Meta Pixel to learn how people find and use this site and how our ads perform; Meta can also use your visit for ads. OK also allows Microsoft Clarity session recordings; Opt out turns all of them off. Change it later in '
    : 'With your OK, Google Analytics, Microsoft Clarity (session recordings), PostHog and Meta Pixel measure how visitors use this site and how our ads perform, and Meta can use your visit for ads. Decline and they set no cookies; Google gets only cookieless counts. Change it later in ';
  const currentLabel = current
    ? current === 'granted'
      ? notice ? 'OK' : 'Accepted'
      : notice ? 'Opted out' : 'Declined'
    : '';
  box.innerHTML =
    `<b id="sa-ck-t">${notice ? 'Analytics on perflection.ai' : 'Cookies on perflection.ai'}</b>` +
    `<p id="sa-ck-d">${text}<strong>Cookie settings</strong>, in the site footer. <a href="/legal/privacy">Privacy Policy</a></p>` +
    (current ? `<p class="cur">Your current choice: <strong>${currentLabel}</strong></p>` : '') +
    `<div class="row"><button type="button" class="no">${notice ? 'Opt out' : 'Decline'}</button>` +
    `<button type="button" class="yes">${notice ? 'OK' : 'Accept'}</button></div>`;
  const choose = (choice: ConsentChoice) => {
    close();
    saveConsent(choice);
  };
  box.querySelector('.no')?.addEventListener('click', () => choose('denied'));
  box.querySelector('.yes')?.addEventListener('click', () => choose('granted'));
  document.body.appendChild(box);
};

onOpenCookieSettings(open);
if (readConsent() === null && !analyticsDisabledHere()) open();
