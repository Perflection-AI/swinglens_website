import type { CaptureResult, PostHog } from 'posthog-js';
import { linkPageTemplate, linkPageType, scrubLinkUrls } from './linkPages';

/**
 * PostHog on the website: loaded only after the visitor accepts cookies (utils/consent.ts), and
 * only as an event counter. No session recording, surveys, feature flags or extra scripts; no
 * person profiles for anonymous visitors. Web events carry `$lib = web`, which tells them apart
 * from the app's events.
 *
 * On link pages (utils/linkPages.ts) there is no autocapture, and every URL an event carries
 * becomes the page's template (`/invite/:id`) before it leaves the browser.
 */

// The project API key is PostHog's public, write-only client key. Empty: PostHog stays off.
const POSTHOG_PROJECT_KEY = '';
const POSTHOG_HOST = 'https://us.i.posthog.com';
// The real key only counts the real site, not dev servers or previews.
const SITE_HOSTS = ['perflection.ai', 'www.perflection.ai'];

// Local testing only: VITE_POSTHOG_KEY / VITE_POSTHOG_HOST in .env.local point a local build at a
// test project or a mock server, on any host.
const ENV_KEY = import.meta.env.VITE_POSTHOG_KEY as string | undefined;
const ENV_HOST = import.meta.env.VITE_POSTHOG_HOST as string | undefined;

const projectKey = (): string | null => {
  if (ENV_KEY) return ENV_KEY;
  return POSTHOG_PROJECT_KEY && SITE_HOSTS.includes(window.location.hostname) ? POSTHOG_PROJECT_KEY : null;
};

const scrub = (value: unknown): unknown => {
  if (typeof value === 'string') return scrubLinkUrls(value);
  if (Array.isArray(value)) return value.map(scrub);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, scrub(inner)]));
  }
  return value;
};

/** Every event, on every page: no link-page URL leaves the browser, whatever property holds it. */
const beforeSend = (event: CaptureResult | null): CaptureResult | null => {
  if (!event) return null;
  event.properties = scrub(event.properties) as CaptureResult['properties'];
  if (event.$set) event.$set = scrub(event.$set) as CaptureResult['$set'];
  if (event.$set_once) event.$set_once = scrub(event.$set_once) as CaptureResult['$set_once'];
  const linkType = linkPageType();
  if (linkType) {
    const template = linkPageTemplate(linkType);
    event.properties.$current_url = window.location.origin + template;
    event.properties.$pathname = template;
  }
  return event;
};

let client: PostHog | null = null;
let loading: Promise<void> | null = null;
let stopped = false;
const queued: Array<[string, Record<string, unknown>]> = [];

const send = (posthog: PostHog, event: string, properties: Record<string, unknown>): void => {
  // A beacon still goes out when the tap hands the page over to the App Store.
  posthog.capture(event, properties, { send_instantly: true, transport: 'sendBeacon' });
};

/** After Accept. Safe to call more than once. */
export const loadPostHog = (): Promise<void> => {
  if (loading) return loading;
  const key = projectKey();
  if (!key) return Promise.resolve();
  const onLinkPage = linkPageType() !== null;

  loading = import('posthog-js')
    .then(({ default: posthog }) => {
      if (stopped) return;
      posthog.init(key, {
        api_host: ENV_HOST || POSTHOG_HOST,
        person_profiles: 'identified_only',
        persistence: 'localStorage',
        capture_pageview: 'history_change',
        autocapture: !onLinkPage,
        capture_dead_clicks: false,
        capture_heatmaps: false,
        capture_performance: false,
        capture_exceptions: false,
        disable_session_recording: true,
        disable_surveys: true,
        disable_product_tours: true,
        disable_conversations: true,
        disable_web_experiments: true,
        disable_external_dependency_loading: true,
        advanced_disable_flags: true,
        mask_personal_data_properties: true,
        before_send: beforeSend,
      });
      client = posthog;
      for (const [event, properties] of queued.splice(0)) send(posthog, event, properties);
    })
    .catch(() => undefined);
  return loading;
};

/** Sends now, or once PostHog has loaded. Dropped when PostHog was never asked to load. */
export const captureWebEvent = (event: string, properties: Record<string, unknown>): void => {
  if (stopped) return;
  if (client) send(client, event, properties);
  else if (loading) queued.push([event, properties]);
};

/** Decline after Accept. */
export const shutDownPostHog = (): void => {
  stopped = true;
  queued.length = 0;
  client?.opt_out_capturing();
};
