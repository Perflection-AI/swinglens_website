/**
 * Handing a landing page's link over to the app, installed or not.
 *
 * Why not just link to `swinglens://…`: when the app is not installed, iOS answers a custom scheme
 * with an error dialog ("…couldn't be opened") and the visitor is stuck (Build 251 QA). A Universal
 * Link does not help either: iOS never opens the app for the page the visitor is already on.
 *
 * So every "open in the app" button does the same two things:
 *  1. copies this page's URL (its invite / share link, `?env=` included) to the clipboard, and
 *  2. opens the App Store page, which shows "Get" when the app is missing and "Open" when it is there.
 *
 * Either way the app starts with the link on the clipboard. Right after sign-up — or on the next
 * foreground for a signed-in student — `InviteCodeDetector` reads it and opens the same flow the
 * link itself would have: the prefilled "connect to your coach" card.
 */

const APP_STORE_BASE = 'https://apps.apple.com/app/apple-store/id6754829630';
const PROVIDER_TOKEN = '127675982';

/** App Store link with an App Store Connect campaign token, one per landing page. */
export const appStoreUrl = (campaign: string): string =>
  `${APP_STORE_BASE}?pt=${PROVIDER_TOKEN}&ct=${encodeURIComponent(campaign)}&mt=8`;

/**
 * Copies `text` synchronously, inside the tap that is about to leave the page.
 *
 * `execCommand('copy')` first: it completes before the navigation that follows, where the async
 * Clipboard API may still be pending when the App Store takes over. The Clipboard API is the
 * fallback for browsers that dropped `execCommand`.
 */
export const copyForApp = (text: string = window.location.href): void => {
  let copied = false;
  try {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.top = '0';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.focus();
    field.setSelectionRange(0, text.length);
    copied = document.execCommand('copy');
    document.body.removeChild(field);
  } catch {
    copied = false;
  }
  if (!copied) {
    navigator.clipboard?.writeText(text).catch(() => undefined);
  }
};
