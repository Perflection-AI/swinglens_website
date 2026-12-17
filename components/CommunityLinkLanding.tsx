import React, { useEffect } from 'react';
import { StoreLink } from './StoreLink';
import { WeChatOpenInBrowser } from './WeChatOpenInBrowser';
import { appStoreUrl, copyForApp } from '../utils/appHandoff';
import { envQuery, linkEnv } from '../utils/shareApi';

/**
 * Community links from the app: `/friend/{code}` (a golfer's friend code), `/coach/{id}` (a coach's public page) and
 * `/group/{code}` (a group or a challenge). Same page for all three, no backend call: the app looks the code up.
 *
 * With the app installed iOS opens these as Universal Links (apple-app-site-association) and this page never loads.
 * It is for people without the app, and for webviews that block Universal Links.
 *
 * Download copies this page's link, `?env=` included, and opens the App Store (utils/appHandoff.ts). A fresh install
 * starts without the link, so the app's first screen has a Paste button, which hands it on: the friend, coach or
 * group is waiting after sign-up. "Open SneakySwing" is a `swinglens://` link for people who have the app already;
 * it stays secondary because iOS answers it with an error when the app is missing (Build 251 QA).
 *
 * Test links: the code only exists on the server that made it, so the link says `?env=test` and everything here
 * keeps it (the copied link, the app link, PostHog's test project, the tag above the title).
 */
export type CommunityLinkKind = 'friend' | 'coach' | 'group';

interface Content {
  title: string;
  /** Ends the sentence "…open SneakySwing and tap Paste on the first screen to …". */
  purpose: string;
  valid: RegExp;
  appPath: (value: string) => string;
}

const CONTENT: Record<CommunityLinkKind, Content> = {
  friend: {
    title: 'Add your friend on SneakySwing',
    purpose: 'add your friend',
    valid: /^[A-Za-z0-9-]{5,16}$/,
    appPath: (code) => `friend?code=${code}`,
  },
  coach: {
    title: 'See this coach on SneakySwing',
    purpose: 'see this coach',
    valid: /^[0-9]{1,19}$/,
    appPath: (id) => `coach?id=${id}`,
  },
  group: {
    title: 'Join this group on SneakySwing',
    purpose: 'join the group',
    valid: /^[A-Za-z0-9]{5,16}$/,
    appPath: (code) => `group?code=${code}`,
  },
};

/** App Store Connect campaign: per kind, per coach for a coach's page; test links never count as real downloads. */
const campaign = (kind: CommunityLinkKind, value: string): string => {
  if (linkEnv() !== 'prod') return 'web_test_link';
  return kind === 'coach' && value ? `web_coach_${value}` : `web_${kind}`;
};

export const CommunityLinkLanding: React.FC<{ kind: CommunityLinkKind }> = ({ kind }) => {
  const content = CONTENT[kind];
  const raw = window.location.pathname.split('/').filter(Boolean)[1] ?? '';
  const value = content.valid.test(raw) ? raw : '';
  const appLink = `swinglens://community/${content.appPath(value)}${envQuery().replace('?', '&')}`;

  useEffect(() => {
    document.title = `${content.title} | Perflection AI`;
  }, [content.title]);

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
        {/* A test link looks exactly like a real one: say so before anything else. */}
        {linkEnv() !== 'prod' && (
          <p className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-amber-100 text-amber-800">
            {linkEnv() === 'test' ? 'Test environment' : 'Non-production link'}
          </p>
        )}
        <h1 className="text-3xl font-bold">{content.title}</h1>
        {value ? (
          <p>
            Tap Download and we’ll copy this link for you. Then open SneakySwing and tap <strong>Paste</strong> on the
            first screen to {content.purpose}.
          </p>
        ) : (
          <p>This link is incomplete. Ask for it again.</p>
        )}
        <StoreLink
          className="block rounded-xl bg-emerald-700 p-4 text-white font-semibold"
          href={appStoreUrl(campaign(kind, value))}
          onClick={() => {
            if (value) copyForApp();
          }}
        >
          Download on the App Store
        </StoreLink>
        {value && (
          <a className="block underline" href={appLink}>
            Already have the app? Open SneakySwing
          </a>
        )}
      </section>
    </main>
  );
};
