import React from 'react';
import { WeChatOpenInBrowser } from './WeChatOpenInBrowser';

/**
 * Community links (SneakySwing 261203): `/friend/{code}` is a golfer's friend invite (their link or QR), and
 * `/coach/{id}` is a coach's public page.
 *
 * With the app installed, iOS opens these as Universal Links and this page never loads. It is the fallback
 * without the app, inside webviews that block Universal Links (WeChat, Instagram ...), or when iOS opens the link
 * in Safari. The page never calls the backend: the app looks up the code or the coach after it opens.
 *
 * No site analytics on these paths (see the analytics guard in index.html): the path carries a golfer's
 * friend code.
 *
 * No automatic jump to `swinglens://` (unlike CoachLoginLanding): most visitors here don't have the app yet, and
 * Safari answers a custom-scheme jump without the app with an error alert.
 */
type Kind = 'friend' | 'coach';

const COPY: Record<Kind, { title: string; body: string; campaign: string }> = {
  friend: {
    title: 'Add your friend on SneakySwing',
    body: 'Get the app, then open this link again or scan their code to add them as a friend.',
    campaign: 'perflection.ai%20friend%20page',
  },
  coach: {
    title: 'See this coach on SneakySwing',
    body: 'Get the app to see this coach’s page, send a swing for review or ask to join their students.',
    campaign: 'perflection.ai%20coach%20page',
  },
};

// Friend codes are short letters and digits; coach ids are snowflake numbers.
const VALID: Record<Kind, RegExp> = {
  friend: /^[A-Za-z0-9]{4,16}$/,
  coach: /^[1-9][0-9]{0,19}$/,
};

const appLink = (kind: Kind, value: string): string =>
  kind === 'friend'
    ? `swinglens://community/friend?code=${encodeURIComponent(value)}`
    : `swinglens://community/coach?id=${encodeURIComponent(value)}`;

export const CommunityLinkLanding: React.FC<{ kind: Kind }> = ({ kind }) => {
  const value = window.location.pathname.split('/').filter(Boolean)[1] ?? '';
  const valid = VALID[kind].test(value);
  const copy = COPY[kind];
  const storeUrl = `https://apps.apple.com/app/apple-store/id6754829630?pt=127675982&ct=${copy.campaign}&mt=8`;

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
        >
          Download on the App Store
        </a>
        {valid && (
          <a className="block underline" href={appLink(kind, value)}>
            Already have the app? Open SneakySwing
          </a>
        )}
      </section>
    </main>
  );
};
