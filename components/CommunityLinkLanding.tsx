import React, { useEffect, useState } from 'react';
import { WeChatOpenInBrowser } from './WeChatOpenInBrowser';
import { appLinkFor, copyLinkForApp } from '../utils/copyLink';

/**
 * Community links (SneakySwing 261203): `/friend/{code}` is a golfer's friend invite (their link or QR), and
 * `/coach/{id}` is a coach's public page.
 *
 * With the app installed, iOS opens these as Universal Links and this page never loads. It is the fallback without
 * the app, inside webviews that block Universal Links (WeChat, Instagram ...), or when iOS opens the link in Safari.
 * The page never calls the backend: the app looks up the code or the coach after it opens.
 *
 * Tracking without the friend code: index.html cuts a friend code out of the address before Google Analytics and
 * Clarity load (they record `/friend`), and the code is never written into the page (the "Open SneakySwing" control
 * is a button, not a link with the code in its href), so a session recording can't pick it up. A coach id is public
 * and stays in the address, so analytics count visits per coach. Downloads per channel come from the App Store
 * campaign token on the store link (`coach page <id>` per coach); taps are GA events with `link_kind`.
 *
 * Download also copies the link (utils/copyLink): a fresh install never gets the link, and the app's first screen
 * has a Paste button that hands it on, so the friend or coach is waiting after sign-up (contract F, 2026-12-03).
 *
 * No automatic jump to `swinglens://` (unlike CoachLoginLanding): most visitors here don't have the app yet, and
 * Safari answers a custom-scheme jump without the app with an error alert.
 */
type Kind = 'friend' | 'coach';

declare global {
  interface Window {
    /** Set by the head script in index.html before it cuts the value out of the address. */
    __COMMUNITY_LINK__?: { kind: string; value: string };
    gtag?: (...args: unknown[]) => void;
  }
}

const COPY: Record<Kind, { title: string; body: string; campaign: string; pageTitle: string }> = {
  friend: {
    title: 'Add your friend on SneakySwing',
    body: 'Tap Download and we’ll copy this link for you. After installing, open SneakySwing and tap Paste on the first screen to add your friend.',
    campaign: 'perflection.ai%20friend%20page',
    pageTitle: 'Add a friend | SneakySwing',
  },
  coach: {
    title: 'See this coach on SneakySwing',
    body: 'Tap Download and we’ll copy this link for you. After installing, open SneakySwing and tap Paste on the first screen to see this coach’s page, send a swing for review or ask to join their students.',
    campaign: 'perflection.ai%20coach%20page',
    pageTitle: 'Coach page | SneakySwing',
  },
};

// Friend codes are short letters and digits; coach ids are snowflake numbers.
const VALID: Record<Kind, RegExp> = {
  friend: /^[A-Za-z0-9]{4,16}$/,
  coach: /^[1-9][0-9]{0,19}$/,
};

/**
 * The link's code or id: from the head script, which took it out of the address; after a reload, from this tab's
 * session storage (the address no longer has it); else from the path itself (a dev server without the head script).
 */
const readValue = (kind: Kind): string => {
  const stashed = window.__COMMUNITY_LINK__;
  if (stashed?.kind === kind) return stashed.value;
  try {
    const saved = JSON.parse(sessionStorage.getItem('communityLink') ?? 'null');
    if (saved?.kind === kind && typeof saved.value === 'string') return saved.value;
  } catch {
    // no session storage: fall through
  }
  const parts = window.location.pathname.split('/').filter(Boolean);
  return parts[0] === kind ? parts[1] ?? '' : '';
};

const appLink = (kind: Kind, value: string): string =>
  kind === 'friend'
    ? `swinglens://community/friend?code=${encodeURIComponent(value)}`
    : `swinglens://community/coach?id=${encodeURIComponent(value)}`;

/** A GA event per tap, tagged with the kind of link only (never the code). No-op when analytics are off. */
const track = (name: string, kind: Kind) => window.gtag?.('event', name, { link_kind: kind });

export const CommunityLinkLanding: React.FC<{ kind: Kind }> = ({ kind }) => {
  const value = readValue(kind);
  const valid = VALID[kind].test(value);
  const copy = COPY[kind];
  // A coach's page counts installs per coach (App Store Connect › campaigns); a friend code never leaves the page.
  const campaign = kind === 'coach' && valid ? `coach%20page%20${value}` : copy.campaign;
  const storeUrl = `https://apps.apple.com/app/apple-store/id6754829630?pt=127675982&ct=${campaign}&mt=8`;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = copy.pageTitle;
  }, [copy.pageTitle]);

  const openApp = () => {
    track('community_open_app_click', kind);
    window.location.href = appLink(kind, value);
  };

  return (
    <main className="min-h-screen bg-paper flex items-center justify-center p-6">
      <WeChatOpenInBrowser />
      <section className="max-w-md text-center space-y-6">
        <img
          src="/assets/sneakyswing.png"
          alt="SneakySwing"
          className="w-20 h-20 rounded-2xl mx-auto"
          style={{ objectFit: 'contain' }}
        />
        <h1 className="text-3xl font-bold">{copy.title}</h1>
        <p>{valid ? copy.body : 'This link is incomplete. Ask for the link again, or open SneakySwing and go to Community.'}</p>
        <a
          className="block rounded-xl bg-emerald-700 p-4 text-white"
          href={storeUrl}
          referrerPolicy="no-referrer"
          onClick={() => {
            track('community_app_store_click', kind);
            if (valid) setCopied(copyLinkForApp(appLinkFor(`/${kind}/${encodeURIComponent(value)}`)));
          }}
        >
          Download on the App Store
        </a>
        {copied && (
          <p className="text-sm text-gray-600">Link copied. After installing, open SneakySwing and tap Paste.</p>
        )}
        {valid && (
          <button type="button" className="block w-full underline" onClick={openApp}>
            Already have the app? Open SneakySwing
          </button>
        )}
      </section>
    </main>
  );
};
