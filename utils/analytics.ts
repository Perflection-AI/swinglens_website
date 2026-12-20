import { linkPageType } from './linkPages';
import { trackMetaAppStoreTap } from './metaPixel';
import { captureWebEvent } from './posthog';

/**
 * Every App Store button on the site (StoreLink, and the coach login page's plain link).
 *
 * PostHog `[Web] App Store Tapped` is the invite funnel's web step: filter `link_type` to
 * invite / student-invite / f / login for the link pages ("none" elsewhere on the site), and `ct`
 * is the App Store campaign the button opens (web_invite, web_student_invite, web_feedback, …).
 * Google gets the same tap as `app_store_tap`, Meta Pixel as `AppStoreTap` (marketing pages only). While analytics are off (Europe before Accept, or
 * after Decline / Opt out) that is a cookieless Consent Mode ping, and PostHog and Meta get nothing.
 */
export const trackAppStoreTap = (href: string): void => {
  // Counting must never get in the way of the tap itself: the link copy and the App Store hand-off
  // (utils/appHandoff.ts, StoreLink's in-app-browser escape) run whatever happens here.
  try {
    let ct: string | null = null;
    try {
      ct = new URL(href).searchParams.get('ct');
    } catch {
      ct = null;
    }
    const properties = { link_type: linkPageType() ?? 'none', ct };
    window.gtag?.('event', 'app_store_tap', properties);
    captureWebEvent('[Web] App Store Tapped', properties);
    trackMetaAppStoreTap(ct);
  } catch {
    // Analytics failed; the visitor still gets the App Store.
  }
};
