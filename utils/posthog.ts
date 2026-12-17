import type { CaptureResult, PostHog } from 'posthog-js';
import { linkPageTemplate, linkPageType, scrubLinkUrls } from './linkPages';
import { linkEnv } from './shareApi';
import { visitSource } from './visitSource';

/**
 * PostHog on the website: loaded when analytics are on (utils/consent.ts: by default outside Europe,
 * after Accept in Europe), for the app funnel and for which sources bring visitors who download.
 *
 * Events: `$pageview`, `[Web] App Store Tapped` (utils/analytics.ts), and on the marketing pages
 * also `$pageleave` (time on page) and `$autocapture` for clicks on links and buttons (no form
 * fields, no copied text, no text typed anywhere). Link pages (utils/linkPages.ts) send only the
 * first two: their URLs carry codes, tokens and names. No session recording, surveys, feature flags
 * or extra scripts; no person profiles for anonymous visitors. Every event carries `visit_source`
 * when the source is known (utils/visitSource.ts).
 *
 * It sends to the app's own PostHog projects, so the web step sits next to the app's events in one
 * funnel: SneakySwing (prod) by default, SneakySwingTest when the page was opened from a test or
 * LAN link (`?env=test`, `?api=`; see utils/shareApi.ts), the same split as the app's builds. Web
 * events carry `$lib = web`, which tells them apart from the app's, and `link_env`
 * (`prod` / `test` / `custom`, or `local` off perflection.ai).
 *
 * Every URL an event carries has link-page paths replaced by their template (`/invite/:id`) before
 * it leaves the browser (utils/linkPages.ts).
 */

// The app's project API keys (SwingLens PostHogTracker.swift: prodProjectKey, testProjectKey).
// PostHog project API keys are public, send-only client keys.
const PROD_PROJECT_KEY = 'phc_DpZ1xlpUbkuzu97JWiYOxTH4z7rD3l5uRe4Ox6d2RW0'; // SneakySwing
const TEST_PROJECT_KEY = 'phc_tlQNR1vUDvFoUj2UOQaV6jbgWZ5x3QcXcDHa2I9JwbZ'; // SneakySwingTest
const POSTHOG_HOST = 'https://us.i.posthog.com';
// The real key only counts the real site, not dev servers or previews.
const SITE_HOSTS = ['perflection.ai', 'www.perflection.ai'];

// Local testing only: VITE_POSTHOG_KEY / VITE_POSTHOG_HOST in .env.local point a local build at a
// test project or a mock server, on any host.
const ENV_KEY = import.meta.env.VITE_POSTHOG_KEY as string | undefined;
const ENV_HOST = import.meta.env.VITE_POSTHOG_HOST as string | undefined;

const projectKey = (): string | null => {
  if (ENV_KEY) return ENV_KEY;
  if (!SITE_HOSTS.includes(window.location.hostname)) return null;
  return linkEnv() === 'prod' ? PROD_PROJECT_KEY : TEST_PROJECT_KEY;
};

const scrub = (value: unknown): unknown => {
  if (typeof value === 'string') return scrubLinkUrls(value);
  if (Array.isArray(value)) return value.map(scrub);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, scrub(inner)]));
  }
  return value;
};

/** Which traffic this page view is: per event, because only link-page URLs carry `?env=`. */
const webEnv = (): string => (SITE_HOSTS.includes(window.location.hostname) ? linkEnv() : 'local');

/** Every event, on every page: no link-page URL leaves the browser, whatever property holds it. */
const beforeSend = (event: CaptureResult | null): CaptureResult | null => {
  if (!event) return null;
  event.properties = scrub(event.properties) as CaptureResult['properties'];
  event.properties.link_env = webEnv();
  const source = visitSource();
  if (source) event.properties.visit_source = source;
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

/** When analytics are on (utils/consent.ts). Safe to call more than once. */
export const loadPostHog = (): Promise<void> => {
  if (loading) return loading;
  const key = projectKey();
  if (!key) return Promise.resolve();

  // Decided once per page load: a visitor who lands on a link page keeps the minimal set for the
  // whole visit. The ignore list also covers a link page reached later in the same visit.
  const marketingPage = !linkPageType();

  loading = import('posthog-js')
    .then(({ default: posthog }) => {
      if (stopped) return;
      posthog.init(key, {
        api_host: ENV_HOST || POSTHOG_HOST,
        person_profiles: 'identified_only',
        persistence: 'localStorage',
        capture_pageview: 'history_change',
        capture_pageleave: marketingPage,
        autocapture: marketingPage
          ? {
              dom_event_allowlist: ['click'],
              element_allowlist: ['a', 'button'],
              url_ignorelist: [/\/(invite|f|student-invite|login|friend|coach|group)(\/|$|\?|#)/],
              capture_copied_text: false,
            }
          : false,
        rageclick: false,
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

/** Decline / Opt out while PostHog may be running. */
export const shutDownPostHog = (): void => {
  stopped = true;
  queued.length = 0;
  client?.opt_out_capturing();
};
