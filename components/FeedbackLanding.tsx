import React, { useEffect, useState } from 'react';
import { StoreLink } from './StoreLink';
import { WeChatOpenInBrowser } from './WeChatOpenInBrowser';
import { fetchShared, linkEnv, PublicFeedback } from '../utils/shareApi';
import { appStoreUrl, copyForApp } from '../utils/appHandoff';

// Feedback share landing — /f/{token} (0905 "Feedback Web Share Landing").
//
// A coach shares a feedback link (Instagram bio/DM, email, iMessage). The student
// opens it here, reads the coach's note, and is funneled into the app:
//  - "Open in SneakySwing" copies this link and opens the App Store ("Get" or "Open"); the app
//    picks the link up from the clipboard after sign-up / on open and claims it — the coach's
//    prefilled invite card, connected at once (utils/appHandoff.ts, Build 251). It used to fire
//    `swinglens://f/…`, which errors out when the app is not installed.
//
// Data comes from the backend public endpoint GET {api}/api/public/feedback/{token}.
// The token is an unguessable 32-hex credential minted per feedback; the endpoint is
// unauthenticated by design. Since 0920 it returns a still, a title and the first ten
// characters of the coach's note — never a playback URL. Anyone holding the link holds the
// content, so the clip itself stays behind the app's authenticated read.
// Any failure (bad token, revoked, deleted feedback) is a single generic "not found"
// state — the backend deliberately does not distinguish reasons.
//
// Local/dev override: append ?api=http://192.168.1.107:7891 to hit a local backend.

const APP_STORE_URL = appStoreUrl('web_feedback');

type LoadState =
  | { phase: 'loading' }
  | { phase: 'ready'; feedback: PublicFeedback }
  | { phase: 'notFound' };

const extractToken = (): string | null => {
  const match = window.location.pathname.match(/\/f\/([A-Za-z0-9]{8,64})/);
  return match ? match[1] : null;
};

export const FeedbackLanding: React.FC = () => {
  const [state, setState] = useState<LoadState>({ phase: 'loading' });

  useEffect(() => {
    const token = extractToken();
    if (!token) {
      setState({ phase: 'notFound' });
      return;
    }
    fetchShared(token).then((feedback) =>
      setState(feedback ? { phase: 'ready', feedback } : { phase: 'notFound' })
    );
  }, []);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center px-6 py-12"
      style={{ background: 'linear-gradient(160deg,#F8FAF5 0%,#E8F3D8 100%)' }}
    >
      <div className="w-full max-w-xl flex flex-col items-center text-center">
      <WeChatOpenInBrowser />
        <img
          src="/assets/sneakyswing.png"
          alt="SneakySwing"
          className="w-14 h-14 rounded-2xl mb-3"
          onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
        />
        <p className="text-sm font-semibold tracking-wide text-emerald-700 uppercase mb-3">
          {state.phase === 'ready' && state.feedback.videoId ? 'Coach Video' : 'Coach Feedback'} · SneakySwing
        </p>

        {/* A non-prod link renders identically to a real one, which is how a test link ends up
            being sent to a real student. Say so, once, above the fold. */}
        {linkEnv() !== 'prod' && (
          <p className="mb-6 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-amber-100 text-amber-800">
            {linkEnv() === 'test' ? 'Test environment' : 'Non-production link'}
          </p>
        )}

        <div className="mb-5" />

        {state.phase === 'loading' && (
          <p className="text-gray-500 animate-pulse">Loading your coach's feedback…</p>
        )}

        {state.phase === 'notFound' && (
          <div className="flex flex-col items-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-3">This link isn't available</h1>
            <p className="text-gray-500 mb-10">
              The feedback may have been removed, or the link is incorrect.
              Ask your coach to share it again.
            </p>
            <StoreLink
                href={APP_STORE_URL}
                className="inline-flex items-center gap-2 font-semibold text-white rounded-xl transition hover:brightness-110"
                style={{
                  background: '#719241',
                  padding: '14px 28px',
                  fontSize: '15px',
                  letterSpacing: '.02em',
                  boxShadow: '0 8px 24px -8px rgba(113,146,65,0.6)',
                }}
              >
                Download on the App Store
              </StoreLink>
          </div>
        )}

        {state.phase === 'ready' && (
          <div className="w-full flex flex-col items-center">
            {/* A still, never a player: the clip is what the app is for. */}
            {state.feedback.thumbnailUrl && (
              <img
                src={state.feedback.thumbnailUrl}
                alt="Swing"
                className="w-full max-w-sm rounded-3xl shadow-lg mb-8 object-cover"
                style={{ maxHeight: '420px' }}
                onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
              />
            )}

            {state.feedback.status === 'processing' ? (
              <p className="text-gray-500 mb-8">
                Your coach's feedback is still being prepared. Check back in a minute.
              </p>
            ) : (
              <>
                {state.feedback.title && (
                  <h1 className="text-3xl font-bold text-gray-900 mb-5 leading-snug">
                    ⛳️ {state.feedback.title}
                  </h1>
                )}
                {state.feedback.note4student && (
                  <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line mb-2 text-left w-full">
                    {state.feedback.note4student}
                  </p>
                )}
                <p className="text-sm text-gray-500 mb-6 text-left w-full">
                  Open the app to read the rest and watch the clip.
                </p>
              </>
            )}

            <p className="text-sm text-gray-400 mb-12">
              {state.feedback.coachName ? `— Coach ${state.feedback.coachName}` : '— Your coach'}
              {state.feedback.createdAt
                ? ` · ${new Date(state.feedback.createdAt).toLocaleDateString()}`
                : ''}
            </p>

            <div className="w-full text-left text-sm text-gray-700 bg-white/70 rounded-2xl px-5 py-4 mb-6">
              <p className="font-semibold text-gray-900 mb-2">No account yet?</p>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Tap <strong>Open in SneakySwing</strong>. The App Store shows <strong>Get</strong> (or <strong>Open</strong> if you already have the app).</li>
                <li>Open the app and sign up.</li>
                <li>Confirm your coach's invite. You're connected right away and this {state.feedback.videoId ? 'video' : 'feedback'} is in your account.</li>
              </ol>
              <p className="text-xs text-gray-500 mt-2">
                Opened in WeChat? Choose "Open in Safari" from the ··· menu first.
                {state.feedback.coachInviteCode && (
                  <> Your coach's invite code is <strong>{state.feedback.coachInviteCode}</strong>.</>
                )}
              </p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <StoreLink
                href={APP_STORE_URL}
                onClick={() => copyForApp()}
                className="inline-flex items-center gap-2 font-semibold text-white rounded-xl transition hover:brightness-110"
                style={{
                  background: '#719241',
                  padding: '14px 28px',
                  fontSize: '15px',
                  letterSpacing: '.02em',
                  boxShadow: '0 8px 24px -8px rgba(113,146,65,0.6)',
                }}
              >
                Open in SneakySwing
              </StoreLink>
              <p className="text-xs text-gray-400 max-w-xs">
                {state.feedback.videoId
                  ? 'Play this video, and everything else from your coach, inside the app.'
                  : "Watch the full video feedback with your coach's voice-over inside the app."}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
