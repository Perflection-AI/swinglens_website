import { linkPageType } from './linkPages';
import { captureWebEvent } from './posthog';

/**
 * Every App Store button on the site (StoreLink, and the coach login page's plain link).
 *
 * PostHog `[Web] App Store Tapped` is the invite funnel's web step: filter `link_type` to
 * invite / student-invite / f / login for the link pages ("none" elsewhere on the site), and `ct`
 * is the App Store campaign the button opens (web_invite, web_student_invite, web_feedback, …).
 * Google gets the same tap as `app_store_tap`; until the visitor accepts cookies that is a
 * cookieless Consent Mode ping, and PostHog gets nothing.
 */
export const trackAppStoreTap = (href: string): void => {
  let ct: string | null = null;
  try {
    ct = new URL(href).searchParams.get('ct');
  } catch {
    ct = null;
  }
  const properties = { link_type: linkPageType() ?? 'none', ct };
  window.gtag?.('event', 'app_store_tap', properties);
  captureWebEvent('[Web] App Store Tapped', properties);
};
